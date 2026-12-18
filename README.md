# WebstoreApp Angular frontend

Local demonstration store built with Angular 9 and [Spring Boot](https://github.com/zdziecg/WebstoreApp-SpringBoot-Backend/tree/restore/store-stage-1). This branch reconstructs the missing TypeScript sources. It does not need the archived Heroku bundle.

## Run locally

1. In the backend repository, use JDK 11 and run `mvnw.cmd package` on Windows or `sh mvnw package` on Linux. Start the server from its root:

   ```sh
   java -jar target/webstore-0.0.1-SNAPSHOT.jar --server.address=127.0.0.1 --spring.h2.console.enabled=false
   ```

2. In this directory, with Node 24 and npm 11, run:

   ```sh
   npm ci --legacy-peer-deps --ignore-scripts
   npm start
   ```

3. Open http://localhost:4200 and use the seeded demo account `Test` / `Test`. Angular proxies API and product images to http://127.0.0.1:7776. To change it set `STORE_API` before starting npm. Login uses the Spring session cookie. The cart is kept in memory and resets on page reload. H2 resets when the server restarts.

Use loopback only. These legacy dependencies and demo credentials are unsuitable for public deployment. Email activation needs a configured Spring mail sender and a backend activation URL (`--store.base-url=http://localhost:7776`). No SMTP credentials are bundled.

## Verification

- `npm run build` generates `static/`. For a combined local server use Spring's `--spring.resources.static-locations=file:./static/,classpath:/static/` from this directory.
- `npm test -- --watch=false --browsers=ChromeHeadless` runs the component tests with Chrome.
- The purchase test writes a demo order. Use a disposable backend. Start Angular with `npm start -- --host 127.0.0.1 --port 4211` and set `STORE_API` to that backend before startup. Then run the following in PowerShell from this directory:

  ```powershell
  npm install --prefix ../.stage1-tools --ignore-scripts playwright-core@1.55.0
  $env:NODE_PATH = (Resolve-Path ../.stage1-tools/node_modules).Path
  $env:CHROME_BIN = "C:\Program Files\Google\Chrome\Application\chrome.exe"
  node scripts/store-smoke.cjs
  ```

  Override `STORE_UI` to test another local frontend. The script checks catalog filtering, cart editing, rejected login, checkout failure and recovery, history and logout.
