import PromoCode from '../models/PromoCode.js';

// Validate promo code
export const validatePromoCode = async (req, res) => {
  try {
    const { code, amount } = req.body;

    if (!code || !amount) {
      return res.status(400).json({ message: 'Promo code and amount are required' });
    }

    const promoCode = await PromoCode.findOne({
      code: code.toUpperCase(),
      active: true
    });

    if (!promoCode) {
      return res.status(404).json({
        valid: false,
        message: 'Invalid or expired promo code'
      });
    }

    let discount = 0;

    if (promoCode.discountType === 'percentage') {
      discount = (amount * promoCode.discountValue) / 100;
    } else if (promoCode.discountType === 'fixed') {
      discount = promoCode.discountValue;
    }

    // Ensure discount doesn't exceed the amount
    discount = Math.min(discount, amount);

    res.json({
      valid: true,
      code: promoCode.code,
      discountType: promoCode.discountType,
      discountValue: promoCode.discountValue,
      discount: discount,
      finalAmount: amount - discount,
      message: 'Promo code applied successfully'
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
