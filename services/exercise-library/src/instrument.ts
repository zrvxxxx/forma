import * as Sentry from '@sentry/nestjs';

Sentry.init({
  dsn: process.env.GLITCHTIP_DSN,
  enabled: !!process.env.GLITCHTIP_DSN,
  environment: process.env.NODE_ENV,
  release: process.env.APP_VERSION,
  maxBreadcrumbs: 10,

  beforeSend(event) {
    const frames =
      event.exception?.values?.flatMap((v) => v.stacktrace?.frames ?? []) ?? [];
    if (frames.length > 0 && !frames.some((f) => f.in_app)) {
      return null;
    }
    return event;
  },
});
