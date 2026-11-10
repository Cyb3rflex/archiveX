// Health check controller.
// Performs a real database connectivity test via Supabase — does not simply return a static string.
// If the database is unreachable, the endpoint responds with HTTP 503 Service Unavailable.

'use strict';

const supabaseAdmin = require('../lib/supabase-admin');
const { successResponse, errorResponse } = require('../utils/api-response');

/**
 * GET /api/v1/health
 * Returns server and database health status.
 * @param {import('express').Request} _req
 * @param {import('express').Response} res
 */
async function healthCheck(_req, res) {
  try {
    // Execute a minimal query to verify the database connection is live
    const { error } = await supabaseAdmin.from('faculties').select('id').limit(1);

    if (error) {
      console.error('[Health] Database connectivity check failed:', error.message);
      return errorResponse(
        res,
        'ArchiveX API is running, but the database is unavailable.',
        503,
      );
    }

    return successResponse(res, 'ArchiveX API is healthy', {
      database: 'connected',
    });
  } catch (err) {
    console.error('[Health] Database connectivity check failed:', err.message);

    return errorResponse(
      res,
      'ArchiveX API is running, but the database is unavailable.',
      503,
    );
  }
}

module.exports = { healthCheck };
