-- 1. Restricted Financial Pools
CREATE TABLE IF NOT EXISTS financial_pools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(40) UNIQUE NOT NULL,
    name_en VARCHAR(120) NOT NULL,
    name_am VARCHAR(120) NOT NULL,
    current_balance DECIMAL(14, 2) NOT NULL DEFAULT 0.00,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO financial_pools (code, name_en, name_am, current_balance) VALUES
('CLERGY_EQUALIZATION', 'Central Clergy Equalization Pool', 'የካህናት እኩል ደመወዝ ፈንድ', 14850000.00),
('CONSTRUCTION_CORP', 'In-House Engineering & Construction', 'የቤተክርስቲያን የግንባታ ድርጅት', 12400000.00),
('AGRICULTURE_TRUST', 'Rural Agriculture & Land Development', 'የገጠር እርሻና መሬት ልማት', 16000000.00),
('HEALTH_EDU', 'Schools, Clinics & Clergy Scholarships', 'ትምህርት ቤቶችና ሆስፒታሎች', 9120000.00)
ON CONFLICT (code) DO NOTHING;

-- 2. Fund-Tagged Donations Ledger
CREATE TABLE IF NOT EXISTS donations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    donor_name VARCHAR(150),
    donor_email VARCHAR(150) NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    currency VARCHAR(5) CHECK (currency IN ('USD', 'ETB')),
    frequency VARCHAR(15) CHECK (frequency IN ('MONTHLY', 'ONCE')),
    gateway VARCHAR(20) CHECK (gateway IN ('STRIPE', 'CHAPA')),
    gateway_tx_ref VARCHAR(150) UNIQUE NOT NULL,
    pool_code VARCHAR(40) REFERENCES financial_pools(code),
    status VARCHAR(20) DEFAULT 'COMPLETED',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Automatic Pool Balance Increment Trigger
CREATE OR REPLACE FUNCTION increment_pool_balance()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE financial_pools
    SET current_balance = current_balance + NEW.amount,
        updated_at = NOW()
    WHERE code = NEW.pool_code;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_after_donation_insert
AFTER INSERT ON donations
FOR EACH ROW
EXECUTE FUNCTION increment_pool_balance();
