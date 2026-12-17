# Required before public launch or real client data
- Currency: Bank Indonesia rules (PBI 17/3/PBI/2015) generally require prices in Rupiah only and bar dual IDR/foreign quotation. USD-only is prototype-only until legal review.
- Privacy: comply with Indonesia's PDP Law (UU 27/2022) for passports, KTP, deeds: consent, encryption at rest, access control, retention and deletion.
- Infrastructure: PostgreSQL, private encrypted file storage, HTTPS, CDN, daily backups, target load under 3 s globally.
- Replace placeholder logo, images, prices, contacts, testimonials; finalise Privacy and Terms; remove noindex.

# Payments (later phase)
PayPal, Xendit, DOKU, SWIFT/Wise (manual verification). Automatic invoices, signed webhooks, no card data on our server.
Confirm each gateway's supported currencies first.
