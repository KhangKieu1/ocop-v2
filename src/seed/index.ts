import './patch-next-env';

export async function runSeed() {
  const mod = await import('./seed');
  return mod.runSeed();
}

const isDirectExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv.some((arg) => arg.includes('seed'));

if (isDirectExecution) {
  runSeed()
    .then(() => {
      process.exit(0);
    })
    .catch((err) => {
      console.error('Lỗi khi chạy seed:', err);
      process.exit(1);
    });
}
