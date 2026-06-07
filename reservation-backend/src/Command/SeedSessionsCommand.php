<?php

namespace App\Command;

use App\Document\Session;
use Doctrine\ODM\MongoDB\DocumentManager;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\HttpKernel\KernelInterface;

#[AsCommand(
    name: 'app:seed-sessions',
    description: 'Seed the database with test sessions when no sessions exist.',
)]
class SeedSessionsCommand extends Command
{
    public function __construct(
        private readonly DocumentManager $documentManager,
        private readonly KernelInterface $kernel,
    ) {
        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $repository = $this->documentManager->getRepository(Session::class);
        if ($repository->findOneBy([]) !== null) {
            $output->writeln('<comment>Sessions already exist. Skipping test session seed.</comment>');
            return Command::SUCCESS;
        }

        $fixturePath = $this->kernel->getProjectDir() . '/config/fixtures/sessions.json';
        if (!is_file($fixturePath)) {
            $output->writeln(sprintf('<error>Session fixture file not found: %s</error>', $fixturePath));
            return Command::FAILURE;
        }

        try {
            $rows = json_decode((string) file_get_contents($fixturePath), true, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException $exception) {
            $output->writeln(sprintf('<error>Invalid session fixture JSON: %s</error>', $exception->getMessage()));
            return Command::FAILURE;
        }

        if (!is_array($rows)) {
            $output->writeln('<error>Session fixture must contain a JSON array.</error>');
            return Command::FAILURE;
        }

        $created = 0;
        foreach ($rows as $index => $row) {
            if (!is_array($row)) {
                $output->writeln(sprintf('<error>Session fixture row %d must be an object.</error>', $index + 1));
                return Command::FAILURE;
            }

            foreach (['language', 'date', 'time', 'location', 'numberOfSeats'] as $field) {
                if (!array_key_exists($field, $row) || $row[$field] === '') {
                    $output->writeln(sprintf('<error>Session fixture row %d is missing "%s".</error>', $index + 1, $field));
                    return Command::FAILURE;
                }
            }

            $seats = (int) $row['numberOfSeats'];
            if ($seats < 1) {
                $output->writeln(sprintf('<error>Session fixture row %d has invalid seats.</error>', $index + 1));
                return Command::FAILURE;
            }

            try {
                $date = new \DateTimeImmutable((string) $row['date']);
            } catch (\Exception) {
                $output->writeln(sprintf('<error>Session fixture row %d has an invalid date.</error>', $index + 1));
                return Command::FAILURE;
            }

            $session = (new Session())
                ->setLanguage((string) $row['language'])
                ->setDate($date)
                ->setTime((string) $row['time'])
                ->setLocation((string) $row['location'])
                ->setNumberOfSeats($seats);

            $this->documentManager->persist($session);
            $created++;
        }

        $this->documentManager->flush();
        $output->writeln(sprintf('<info>Seeded %d test sessions.</info>', $created));

        return Command::SUCCESS;
    }
}
