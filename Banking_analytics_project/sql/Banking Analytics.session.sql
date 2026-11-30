
-- ==========================================
-- BANKING ANALYTICS PROJECT
-- Fresh Database Based on Actual CSV
-- ==========================================

CREATE DATABASE IF NOT EXISTS banking_analytics_csv;

USE banking_analytics_csv;

-- Create transaction table

CREATE TABLE transactions (

    step INT NOT NULL,

    type VARCHAR(20) NOT NULL,

    amount DECIMAL(20,2) NOT NULL,

    nameOrig VARCHAR(20) NOT NULL,

    oldbalanceOrg DECIMAL(20,2) NOT NULL,

    newbalanceOrig DECIMAL(20,2) NOT NULL,

    nameDest VARCHAR(20) NOT NULL,

    oldbalanceDest DECIMAL(20,2) NOT NULL,

    newbalanceDest DECIMAL(20,2) NOT NULL,

    isFraud TINYINT NOT NULL,

    isFlaggedFraud TINYINT NOT NULL

);

-- Verify table structure

DESCRIBE transactions;


USE banking_analytics_csv;

-- Total records
SELECT COUNT(*) AS total_records
FROM transactions;

-- Transaction types
SELECT type, COUNT(*) AS total
FROM transactions
GROUP BY type
ORDER BY total DESC;

-- Fraud distribution
SELECT isFraud, COUNT(*) AS total
FROM transactions
GROUP BY isFraud;

-- Check transaction values
SELECT
    ROUND(SUM(amount), 2) AS total_transaction_value,
    ROUND(AVG(amount), 2) AS average_transaction,
    MAX(amount) AS highest_transaction
FROM transactions;

USE banking_analytics_csv;

-- Total records
SELECT COUNT(*) AS total_records
FROM transactions;

-- Check missing values
SELECT
    SUM(step IS NULL) AS missing_step,
    SUM(type IS NULL) AS missing_type,
    SUM(amount IS NULL) AS missing_amount,
    SUM(nameOrig IS NULL) AS missing_sender,
    SUM(nameDest IS NULL) AS missing_receiver
FROM transactions;

-- Check duplicate records
SELECT COUNT(*) AS duplicate_records
FROM (
    SELECT step, type, amount, nameOrig,
           oldbalanceOrg, newbalanceOrig,
           nameDest, oldbalanceDest,
           newbalanceDest, isFraud,
           isFlaggedFraud
    FROM transactions
    GROUP BY step, type, amount, nameOrig,
             oldbalanceOrg, newbalanceOrig,
             nameDest, oldbalanceDest,
             newbalanceDest, isFraud,
             isFlaggedFraud
    HAVING COUNT(*) > 1
) AS duplicates;



SELECT
    type,
    COUNT(*) AS total_transactions
FROM transactions
GROUP BY type
ORDER BY total_transactions DESC;

SELECT
    type,
    ROUND(SUM(amount), 2) AS total_value
FROM transactions
GROUP BY type
ORDER BY total_value DESC;


SELECT
    ROUND(AVG(amount), 2) AS average_transaction,
    ROUND(MIN(amount), 2) AS minimum_transaction,
    ROUND(MAX(amount), 2) AS maximum_transaction
FROM transactions;


SELECT
    COUNT(*) AS total_transactions,
    SUM(isFraud) AS fraud_transactions,
    ROUND(100.0 * SUM(isFraud) / COUNT(*), 4)
        AS fraud_percentage
FROM transactions;


SELECT
    type,
    COUNT(*) AS total_transactions,
    SUM(isFraud) AS fraud_count,
    ROUND(AVG(isFraud) * 100, 4) AS fraud_rate
FROM transactions
GROUP BY type
ORDER BY fraud_rate DESC;


SELECT
    type,
    amount,
    nameOrig,
    nameDest,
    isFraud
FROM transactions
ORDER BY amount DESC
LIMIT 10;

SELECT
    nameOrig,
    COUNT(*) AS transaction_count,
    ROUND(SUM(amount), 2) AS total_amount
FROM transactions
GROUP BY nameOrig
ORDER BY transaction_count DESC
LIMIT 10;


SELECT
    CASE
        WHEN isFraud = 1 THEN 'Fraud'
        ELSE 'Non-Fraud'
    END AS transaction_status,
    COUNT(*) AS transaction_count,
    ROUND(AVG(amount), 2) AS average_amount,
    ROUND(SUM(amount), 2) AS total_amount
FROM transactions
GROUP BY isFraud;


SELECT
    step,
    COUNT(*) AS transaction_count,
    ROUND(SUM(amount), 2) AS total_amount
FROM transactions
GROUP BY step
ORDER BY step;


SELECT
    type,
    COUNT(*) AS flagged_transactions,
    SUM(amount) AS flagged_amount
FROM transactions
WHERE isFlaggedFraud = 1
GROUP BY type;


CREATE OR REPLACE VIEW vw_banking_summary AS
SELECT
    type,
    COUNT(*) AS total_transactions,
    SUM(amount) AS total_amount,
    AVG(amount) AS average_amount,
    SUM(isFraud) AS fraud_transactions,
    SUM(isFlaggedFraud) AS flagged_transactions,
    AVG(isFraud) * 100 AS fraud_rate
FROM transactions
GROUP BY type;



SELECT * FROM vw_banking_summary;
