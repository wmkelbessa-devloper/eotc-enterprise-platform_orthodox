// src/lib/payroll-engine.ts

export type SpiritualRank = 'DIYAKON' | 'KESIS' | 'MEMHIR' | 'ASTEDADARI';
export type ParishTier = 'URBAN_HUB' | 'SEMI_URBAN' | 'RURAL_HARDSHIP';

export interface ClergyPayProfile {
    digitalClergyId: string;
    fullName: string;
    rank: SpiritualRank;
    parishTier: ParishTier;
    yearsOfService: number;
    dependentsCount: number;
    isActiveVerified: boolean;
}

export interface PayslipBreakdown {
    digitalClergyId: string;
    fullName: string;
    basePay: number;
    tenureBonus: number;
    familyAllowance: number;
    ruralHardshipBonus: number;
    totalNetPay: number;
    status: 'ELIGIBLE' | 'HOLD_PENDING_VERIFICATION';
}

const BASE_RANK_RATES: Record<SpiritualRank, number> = {
    DIYAKON: 6000,
    KESIS: 10000,
    MEMHIR: 12500,
    ASTEDADARI: 14000,
};

const RURAL_MULTIPLIERS: Record<ParishTier, number> = {
    URBAN_HUB: 0.0,
    SEMI_URBAN: 0.10,
    RURAL_HARDSHIP: 0.25,
};

export function calculateClergyMonthlyPay(clergy: ClergyPayProfile): PayslipBreakdown {
    if (!clergy.isActiveVerified) {
        return {
            digitalClergyId: clergy.digitalClergyId,
            fullName: clergy.fullName,
            basePay: 0,
            tenureBonus: 0,
            familyAllowance: 0,
            ruralHardshipBonus: 0,
            totalNetPay: 0,
            status: 'HOLD_PENDING_VERIFICATION',
        };
    }

    const basePay = BASE_RANK_RATES[clergy.rank];
    const cappedYears = Math.min(clergy.yearsOfService, 25);
    const tenureBonus = Math.round(basePay * (cappedYears * 0.02));
    const familyAllowance = Math.min(clergy.dependentsCount, 5) * 600;
    const ruralHardshipBonus = Math.round(
        (basePay + tenureBonus) * RURAL_MULTIPLIERS[clergy.parishTier]
    );

    const totalNetPay = basePay + tenureBonus + familyAllowance + ruralHardshipBonus;

    return {
        digitalClergyId: clergy.digitalClergyId,
        fullName: clergy.fullName,
        basePay,
        tenureBonus,
        familyAllowance,
        ruralHardshipBonus,
        totalNetPay,
        status: 'ELIGIBLE',
    };
}
