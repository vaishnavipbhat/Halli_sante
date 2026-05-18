# Security Specification for Halli-Santhe Digital

## Data Invariants
- A product must always have a valid artisan owner.
- Only artisans can create products.
- Buyers can only read products and send messages to artisans.
- A user can only read and write their own profile.
- Messages are private between the buyer and the artisan.

## The "Dirty Dozen" Payloads
1. **Identity Spoofing**: Attempt to create a product with someone else's `artisanId`.
2. **Privilege Escalation**: A buyer attempts to create a product.
3. **Malicious ID**: Use an extremely long string as a product ID to cause resource exhaustion.
4. **Invalid Type**: Set `price` as a string instead of a number.
5. **PII Leak**: A user attempts to list all user profiles (with mobile numbers).
6. **Orphaned Write**: Create a message for a product that doesn't exist.
7. **Cross-User Update**: Attempt to update another user's profile.
8. **Artisan Deletion Spoofing**: Attempt to delete another artisan's product.
9. **Spam Message**: Attempt to create a message with a 1MB text body.
10. **State Corruption**: Attempt to update `artisanId` of an existing product.
11. **Unauthorized Access**: Attempt to read private messages of other users.
12. **Timestamp Forgery**: Attempt to set `createdAt` to a future date manually.

## Test Runner (Logic Check)
The `firestore.rules` will be designed to block these.
