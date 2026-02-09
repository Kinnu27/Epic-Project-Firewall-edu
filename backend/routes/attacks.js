const express = require('express');
const router = express.Router();
const firewall = require('../middleware/firewallRules');

// SQL Injection simulation endpoint
router.post('/sql-injection', async (req, res) => {
    try {
        const { query } = req.body;

        // Detect SQL injection
        const detection = firewall.detectSQLInjection(query);

        // Log the attack
        await firewall.logAttack({
            attackType: 'sql-injection',
            severity: detection.severity,
            blocked: detection.detected,
            payload: query,
            details: {
                detectedPatterns: detection.patterns,
                originalQuery: query,
                sanitizedQuery: firewall.sanitizeSQL(query)
            },
            sourceIP: req.ip || '127.0.0.1',
            targetEndpoint: '/api/attacks/sql-injection',
            detectionRules: detection.patterns
        });

        res.json({
            success: true,
            detected: detection.detected,
            blocked: detection.detected,
            severity: detection.severity,
            message: detection.detected
                ? '🚫 SQL Injection attempt detected and blocked!'
                : '✅ Query appears safe',
            details: {
                originalQuery: query,
                sanitizedQuery: firewall.sanitizeSQL(query),
                detectedPatterns: detection.patterns,
                explanation: detection.detected
                    ? 'The firewall detected malicious SQL patterns in your query.'
                    : 'No malicious SQL patterns detected.'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// XSS simulation endpoint
router.post('/xss', async (req, res) => {
    try {
        const { input } = req.body;

        // Detect XSS
        const detection = firewall.detectXSS(input);

        // Log the attack
        await firewall.logAttack({
            attackType: 'xss',
            severity: detection.severity,
            blocked: detection.detected,
            payload: input,
            details: {
                detectedPatterns: detection.patterns,
                originalInput: input,
                sanitizedInput: firewall.sanitizeXSS(input)
            },
            sourceIP: req.ip || '127.0.0.1',
            targetEndpoint: '/api/attacks/xss',
            detectionRules: detection.patterns
        });

        res.json({
            success: true,
            detected: detection.detected,
            blocked: detection.detected,
            severity: detection.severity,
            message: detection.detected
                ? '🚫 XSS attack detected and blocked!'
                : '✅ Input appears safe',
            details: {
                originalInput: input,
                sanitizedInput: firewall.sanitizeXSS(input),
                detectedPatterns: detection.patterns,
                explanation: detection.detected
                    ? 'The firewall detected malicious script patterns in your input.'
                    : 'No malicious script patterns detected.'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// DDoS simulation endpoint
router.post('/ddos', async (req, res) => {
    try {
        const { requestCount } = req.body;
        const ip = req.ip || '127.0.0.1';

        // Simulate multiple requests
        let detection;
        for (let i = 0; i < requestCount; i++) {
            detection = firewall.detectDDoS(ip, 10, 1000);
        }

        // Log the attack
        await firewall.logAttack({
            attackType: 'ddos',
            severity: detection.severity,
            blocked: detection.detected,
            payload: `${requestCount} requests`,
            details: {
                requestCount: detection.requestCount,
                threshold: detection.threshold,
                timeWindow: '1 second'
            },
            sourceIP: ip,
            targetEndpoint: '/api/attacks/ddos',
            detectionRules: ['Rate limit exceeded']
        });

        res.json({
            success: true,
            detected: detection.detected,
            blocked: detection.detected,
            severity: detection.severity,
            message: detection.detected
                ? '🚫 DDoS attack detected! Rate limit exceeded.'
                : '✅ Request rate within normal limits',
            details: {
                requestCount: detection.requestCount,
                threshold: detection.threshold,
                explanation: detection.detected
                    ? `Received ${detection.requestCount} requests, exceeding threshold of ${detection.threshold}.`
                    : 'Request rate is normal.'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Brute Force simulation endpoint
router.post('/brute-force', async (req, res) => {
    try {
        const { username, attemptCount } = req.body;

        // Simulate multiple login attempts
        let detection;
        for (let i = 0; i < attemptCount; i++) {
            detection = firewall.detectBruteForce(username, 5, 60000);
        }

        // Log the attack
        await firewall.logAttack({
            attackType: 'brute-force',
            severity: detection.severity,
            blocked: detection.detected,
            payload: `${attemptCount} login attempts for ${username}`,
            details: {
                username,
                attemptCount: detection.attemptCount,
                maxAttempts: detection.maxAttempts,
                accountLocked: detection.locked
            },
            sourceIP: req.ip || '127.0.0.1',
            targetEndpoint: '/api/attacks/brute-force',
            detectionRules: detection.locked ? ['Account locked due to excessive attempts'] : []
        });

        res.json({
            success: true,
            detected: detection.detected,
            blocked: detection.detected,
            severity: detection.severity,
            message: detection.detected
                ? '🚫 Brute force attack detected! Account locked.'
                : '✅ Login attempts within normal range',
            details: {
                username,
                attemptCount: detection.attemptCount,
                maxAttempts: detection.maxAttempts,
                accountLocked: detection.locked,
                explanation: detection.detected
                    ? `Account locked after ${detection.attemptCount} failed login attempts.`
                    : 'Login attempts are normal.'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// CSRF simulation endpoint
router.post('/csrf', async (req, res) => {
    try {
        const { token, action } = req.body;
        const expectedToken = 'VALID_CSRF_TOKEN_12345';

        // Validate CSRF token
        const detection = firewall.validateCSRFToken(token, expectedToken);

        // Log the attack
        await firewall.logAttack({
            attackType: 'csrf',
            severity: detection.severity,
            blocked: detection.detected,
            payload: `Action: ${action}, Token: ${token}`,
            details: {
                action,
                tokenProvided: token,
                tokenValid: detection.valid,
                expectedToken: 'VALID_CSRF_TOKEN_12345'
            },
            sourceIP: req.ip || '127.0.0.1',
            targetEndpoint: '/api/attacks/csrf',
            detectionRules: detection.detected ? ['Invalid CSRF token'] : []
        });

        res.json({
            success: true,
            detected: detection.detected,
            blocked: detection.detected,
            severity: detection.severity,
            message: detection.detected
                ? '🚫 CSRF attack detected! Invalid token.'
                : '✅ Valid CSRF token',
            details: {
                action,
                tokenValid: detection.valid,
                explanation: detection.detected
                    ? 'The CSRF token is invalid or missing. Request blocked.'
                    : 'CSRF token is valid. Request allowed.'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// MITM simulation endpoint
router.post('/mitm', async (req, res) => {
    try {
        const { certificateValid } = req.body;

        // Detect MITM
        const detection = firewall.detectMITM(certificateValid);

        // Log the attack
        await firewall.logAttack({
            attackType: 'mitm',
            severity: detection.severity,
            blocked: detection.detected,
            payload: `Certificate validation: ${certificateValid}`,
            details: {
                certificateValid: detection.certificateValid,
                sslValidation: certificateValid ? 'Passed' : 'Failed'
            },
            sourceIP: req.ip || '127.0.0.1',
            targetEndpoint: '/api/attacks/mitm',
            detectionRules: detection.detected ? ['Invalid SSL certificate'] : []
        });

        res.json({
            success: true,
            detected: detection.detected,
            blocked: detection.detected,
            severity: detection.severity,
            message: detection.detected
                ? '🚫 MITM attack detected! Invalid SSL certificate.'
                : '✅ SSL certificate is valid',
            details: {
                certificateValid: detection.certificateValid,
                explanation: detection.detected
                    ? 'SSL certificate validation failed. Possible man-in-the-middle attack.'
                    : 'SSL certificate is valid and trusted.'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Port Scan simulation endpoint
router.post('/port-scan', async (req, res) => {
    try {
        const { ports } = req.body;

        // Detect port scanning
        const detection = firewall.detectPortScan(ports, 5);

        // Log the attack
        await firewall.logAttack({
            attackType: 'port-scan',
            severity: detection.severity,
            blocked: detection.detected,
            payload: `Scanned ports: ${ports.join(', ')}`,
            details: {
                portsScanned: ports,
                portCount: detection.portsScanned,
                threshold: detection.threshold
            },
            sourceIP: req.ip || '127.0.0.1',
            targetEndpoint: '/api/attacks/port-scan',
            detectionRules: detection.detected ? ['Excessive port scanning detected'] : []
        });

        res.json({
            success: true,
            detected: detection.detected,
            blocked: detection.detected,
            severity: detection.severity,
            message: detection.detected
                ? '🚫 Port scanning detected and blocked!'
                : '✅ Normal port access',
            details: {
                portsScanned: ports,
                portCount: detection.portsScanned,
                threshold: detection.threshold,
                explanation: detection.detected
                    ? `Detected scanning of ${detection.portsScanned} ports, exceeding threshold of ${detection.threshold}.`
                    : 'Port access is normal.'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Path Traversal simulation endpoint
router.post('/path-traversal', async (req, res) => {
    try {
        const { path } = req.body;

        // Detect path traversal
        const detection = firewall.detectPathTraversal(path);

        // Log the attack
        await firewall.logAttack({
            attackType: 'path-traversal',
            severity: detection.severity,
            blocked: detection.detected,
            payload: path,
            details: {
                requestedPath: path,
                sanitizedPath: firewall.sanitizePath(path),
                detectedPatterns: detection.patterns
            },
            sourceIP: req.ip || '127.0.0.1',
            targetEndpoint: '/api/attacks/path-traversal',
            detectionRules: detection.patterns
        });

        res.json({
            success: true,
            detected: detection.detected,
            blocked: detection.detected,
            severity: detection.severity,
            message: detection.detected
                ? '🚫 Path traversal attack detected and blocked!'
                : '✅ Path appears safe',
            details: {
                requestedPath: path,
                sanitizedPath: firewall.sanitizePath(path),
                detectedPatterns: detection.patterns,
                explanation: detection.detected
                    ? 'The firewall detected directory traversal patterns in the path.'
                    : 'No directory traversal patterns detected.'
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
