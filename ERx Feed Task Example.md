*Checking the status of your data feeds...*

# Encounter/ERx Data Feed Assessment

## E-Prescription Feed (last 7 days)

| Date       | Number of Files | Total Records | Failed Records |
|------------|-----------------|--------------|----------------|
| 2026-01-13 | 4               | 3,819        | 0              |
| 2026-01-14 | 4               | 5,010        | 0              |
| 2026-01-15 | 3               | 1,456        | **350**        |
| 2026-01-16 | 2               | 1,182        | **1,182**      |
| 2026-01-17 | 4               | 5,041        | 0              |
| 2026-01-18 | 4               | 1,877        | 0              |
| 2026-01-19 | 4               |   663        | 0              |

---

## Encounter Feed (last 7 days)

| Date       | Number of Files | Total Records | Failed Records |
|------------|-----------------|--------------|----------------|
| 2026-01-13 | 3               | 1,165        | 0              |
| 2026-01-14 | 3               | 2,181        | 0              |
| 2026-01-15 | 3               | 2,451        | 0              |
| 2026-01-16 | 3               | 1,466        | 0              |
| 2026-01-17 | 3               | 2,203        | 0              |
| 2026-01-18 | 3               | 1,042        | 0              |
| 2026-01-19 | 2               |   238        | 0              |

---

## Assessment of Issues

- **E-Prescription feed issues on January 15 and 16:**
  - On 2026-01-15, 350 records failed to process in the E-Prescription feed.
  - On 2026-01-16, all records (1,182) failed to process, and only 2 files were received (vs. usual 4), suggesting a potential data feed disruption or technical failure.

- The Encounter feed performed normally, with zero failures.

## Historical Analysis

Reviewing the previous 30-day history:
- The E-Prescription feed virtually never had failed records or missing files, typically processing 4 files daily with all records successful.
- No prior dates experienced complete failures or such high numbers of failed records.
- Lower volumes of files and records are seen on some weekends and holidays, but failures of this magnitude are **not consistent with historical patterns.**

## Potential Issues NOT Consistent With Historical Patterns

- **E-Prescription feed failure:** January 16 saw a complete process failure, and all received files failed to process.
- **Partial failure:** January 15 showed significant partial failure, unlike any other date in the past month.

*Updating your list of steps...*

## Steps to Address E-Prescription Data Feed Failures

### 1. **Contact Upstream Feed Source**
- Notify the pharmacy IT team, interface vendor, or whoever manages E-Prescription data transmission.
- Request confirmation that files for those dates were sent successfully, with complete and correct formatting.

### 2. **Request File Resubmission**
- If files were missing or corrupted, ask for corrected file(s) to be resubmitted for the affected dates (January 15–16).
- Confirm the required file specifications and secure transfer method.

### 3. **Monitor Post-resolution Processing**
- After files have been resubmitted and processed successfully, review the file and record counts in your E-Prescription history in CP 2.0 and validate that they have been received by PharmaForce.
- Compare to standard daily processing volumes and ensure all expected records are captured.

Would you like me to draft an email to send to your IT team to inform them of this situation?