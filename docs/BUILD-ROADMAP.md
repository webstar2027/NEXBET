# NEXBET implementation roadmap

1. Identity and compliance: account lifecycle, email verification, age/KYC provider, jurisdiction and geofencing policy, AML and responsible-gambling limits.
2. Sports data: contract with an odds/fixtures provider; ingest events and markets; suspend stale markets; immutable odds snapshots and provider health monitoring.
3. Betting core: atomic stake reservation, acceptance rules, price-change confirmation, idempotency keys, settlement/reversal ledger, dispute history and reconciliation.
4. Payments: Paystack and Flutterwave merchant applications; written betting-category approval; signed webhook verification; idempotent deposits/refunds; withdrawal review and reconciliation.
5. Virtual football: published rules, reproducible cryptographic seeds, independently reviewed RNG, result integrity and fairness certification.
6. Operations: admin UI, role-based permissions, audit trail, alerts, backups, incident response, penetration testing and load testing.
