const { spawnSync } = require('child_process');
const args = [require.resolve('@angular/cli/bin/ng'), ...process.argv.slice(2)];
// Angular 9 uses webpack 4, which needs the legacy OpenSSL provider on newer Node.
if (Number(process.versions.openssl.split('.')[0]) >= 3) {
  args.unshift('--openssl-legacy-provider');
}
const child = spawnSync(process.execPath, args, {stdio: 'inherit'});
if (child.error) throw child.error;
process.exit(child.status === null ? 1 : child.status);
