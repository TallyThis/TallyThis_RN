import { colors, commonStyles, combineStyles } from '../styles';

describe('Styles Utility', () => {
  describe('colors', () => {
    it('should have all primary color variants', () => {
      expect(colors.primary).toHaveProperty('50');
      expect(colors.primary).toHaveProperty('100');
      expect(colors.primary).toHaveProperty('200');
      expect(colors.primary).toHaveProperty('300');
      expect(colors.primary).toHaveProperty('400');
      expect(colors.primary).toHaveProperty('500');
      expect(colors.primary).toHaveProperty('600');
      expect(colors.primary).toHaveProperty('700');
      expect(colors.primary).toHaveProperty('800');
      expect(colors.primary).toHaveProperty('900');
    });

    it('should have all secondary color variants', () => {
      expect(colors.secondary).toHaveProperty('50');
      expect(colors.secondary).toHaveProperty('100');
      expect(colors.secondary).toHaveProperty('200');
      expect(colors.secondary).toHaveProperty('300');
      expect(colors.secondary).toHaveProperty('400');
      expect(colors.secondary).toHaveProperty('500');
      expect(colors.secondary).toHaveProperty('600');
      expect(colors.secondary).toHaveProperty('700');
      expect(colors.secondary).toHaveProperty('800');
      expect(colors.secondary).toHaveProperty('900');
    });

    it('should have all gray color variants', () => {
      expect(colors.gray).toHaveProperty('50');
      expect(colors.gray).toHaveProperty('100');
      expect(colors.gray).toHaveProperty('200');
      expect(colors.gray).toHaveProperty('300');
      expect(colors.gray).toHaveProperty('400');
      expect(colors.gray).toHaveProperty('500');
      expect(colors.gray).toHaveProperty('600');
      expect(colors.gray).toHaveProperty('700');
      expect(colors.gray).toHaveProperty('800');
      expect(colors.gray).toHaveProperty('900');
    });

    it('should have basic colors', () => {
      expect(colors.white).toBe('#ffffff');
      expect(colors.black).toBe('#000000');
    });

    it('should have semantic colors', () => {
      expect(colors.red).toHaveProperty('500');
      expect(colors.red).toHaveProperty('600');
      expect(colors.blue).toHaveProperty('500');
      expect(colors.blue).toHaveProperty('600');
      expect(colors.green).toHaveProperty('500');
      expect(colors.green).toHaveProperty('600');
      expect(colors.purple).toHaveProperty('500');
      expect(colors.purple).toHaveProperty('600');
      expect(colors.yellow).toHaveProperty('500');
      expect(colors.yellow).toHaveProperty('600');
    });
  });

  describe('commonStyles', () => {
    it('should have flexbox styles', () => {
      expect(commonStyles.flex1).toEqual({ flex: 1 });
      expect(commonStyles.flexRow).toEqual({ flexDirection: 'row' });
      expect(commonStyles.flexCol).toEqual({ flexDirection: 'column' });
      expect(commonStyles.itemsCenter).toEqual({ alignItems: 'center' });
      expect(commonStyles.justifyCenter).toEqual({ justifyContent: 'center' });
    });

    it('should have spacing styles', () => {
      expect(commonStyles.p2).toEqual({ padding: 8 });
      expect(commonStyles.p4).toEqual({ padding: 16 });
      expect(commonStyles.px4).toEqual({ paddingHorizontal: 16 });
      expect(commonStyles.py4).toEqual({ paddingVertical: 16 });
      expect(commonStyles.m4).toEqual({ margin: 16 });
      expect(commonStyles.mx4).toEqual({ marginHorizontal: 16 });
      expect(commonStyles.my4).toEqual({ marginVertical: 16 });
    });

    it('should have text styles', () => {
      expect(commonStyles.textCenter).toEqual({ textAlign: 'center' });
      expect(commonStyles.textWhite).toEqual({ color: colors.white });
      expect(commonStyles.textBlack).toEqual({ color: colors.black });
      expect(commonStyles.fontBold).toEqual({ fontWeight: '700' });
      expect(commonStyles.textLg).toEqual({ fontSize: 18 });
    });

    it('should have background color styles', () => {
      expect(commonStyles.bgWhite).toEqual({ backgroundColor: colors.white });
      expect(commonStyles.bgBlack).toEqual({ backgroundColor: colors.black });
      expect(commonStyles.bgGray50).toEqual({ backgroundColor: colors.gray[50] });
    });

    it('should have border styles', () => {
      expect(commonStyles.border).toEqual({ borderWidth: 1 });
      expect(commonStyles.borderGray200).toEqual({ borderColor: colors.gray[200] });
      expect(commonStyles.rounded).toEqual({ borderRadius: 8 });
      expect(commonStyles.roundedLg).toEqual({ borderRadius: 12 });
    });

    it('should have sizing styles', () => {
      expect(commonStyles.wFull).toEqual({ width: '100%' });
      expect(commonStyles.hFull).toEqual({ height: '100%' });
      expect(commonStyles.w12).toEqual({ width: 48 });
      expect(commonStyles.h12).toEqual({ height: 48 });
    });

    it('should have positioning styles', () => {
      expect(commonStyles.absolute).toEqual({ position: 'absolute' });
      expect(commonStyles.relative).toEqual({ position: 'relative' });
      expect(commonStyles.top0).toEqual({ top: 0 });
      expect(commonStyles.right3).toEqual({ right: 12 });
    });

    it('should have shadow styles', () => {
      expect(commonStyles.shadow).toEqual({
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      });
      expect(commonStyles.shadowLg).toEqual({
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
      });
    });

    it('should have overflow styles', () => {
      expect(commonStyles.overflowHidden).toEqual({ overflow: 'hidden' });
    });

    it('should have opacity styles', () => {
      expect(commonStyles.opacity50).toEqual({ opacity: 0.5 });
      expect(commonStyles.opacity80).toEqual({ opacity: 0.8 });
    });
  });

  describe('combineStyles', () => {
    it('should combine multiple styles into an array', () => {
      const style1 = { color: 'red' };
      const style2 = { fontSize: 16 };
      const style3 = { fontWeight: 'bold' };

      const result = combineStyles(style1, style2, style3);

      expect(result).toEqual([style1, style2, style3]);
    });

    it('should filter out falsy values', () => {
      const style1 = { color: 'red' };
      const style2 = null;
      const style3 = { fontSize: 16 };
      const style4 = undefined;

      const result = combineStyles(style1, style2, style3, style4);

      expect(result).toEqual([style1, style3]);
    });

    it('should return empty array when all values are falsy', () => {
      const result = combineStyles(null, undefined, false);

      expect(result).toEqual([]);
    });

    it('should handle empty arguments', () => {
      const result = combineStyles();

      expect(result).toEqual([]);
    });
  });
});
