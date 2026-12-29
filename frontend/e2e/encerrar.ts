import { execFileSync } from 'node:child_process';

export default function encerrar() {
  execFileSync('docker', [
    'compose',
    '-f',
    'e2e/docker-compose.yml',
    'down',
    '--volumes',
  ]);
}
