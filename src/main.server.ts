import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// Angular >= 19.2 passes a BootstrapContext to the server bootstrap and requires
// it as a 3rd argument; 19.0 / 19.1 take only two. Forwarding the context
// untyped keeps this file compiling and working on both versions.
const bootstrap = (context?: unknown) =>
  (bootstrapApplication as (...args: unknown[]) => Promise<unknown>)(AppComponent, config, context);

export default bootstrap;
