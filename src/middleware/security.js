/**
 * Supplemental security headers. helmet() in server.js already covers the
 * bulk of the OWASP-recommended headers; this adds a couple of explicit
 * project-specific ones and documents intent for auditors.
 */
export const securityHeaders = (req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  });
  next();
};
