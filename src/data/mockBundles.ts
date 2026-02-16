export interface BundleComponent {
  productId: string;
  productName: string;
  sku: string;
  stock: number;
  costPrice: number;
}

export interface Bundle {
  id: string;
  name: string;
  sku: string;
  bundlePrice: number;
  components: BundleComponent[];
  isActive: boolean;
}

export const mockBundles: Bundle[] = [
  {
    id: 'b1',
    name: 'Pack Galaxy S24 Ultra + Tab S9 Ultra',
    sku: 'BUNDLE-SM-S24-TABS9',
    bundlePrice: 2499.00,
    isActive: true,
    components: [
      { productId: '1', productName: 'Samsung Galaxy S24 Ultra 256GB Negro', sku: 'SM-S928B-256-BK', stock: 145, costPrice: 1089.00 },
      { productId: '5', productName: 'Samsung Galaxy Tab S9 Ultra 256GB', sku: 'SM-TAB-S9U-256', stock: 34, costPrice: 1099.00 },
    ],
  },
  {
    id: 'b2',
    name: 'Pack Apple Pro (MacBook + iPad)',
    sku: 'BUNDLE-APPLE-PRO',
    bundlePrice: 3499.00,
    isActive: true,
    components: [
      { productId: '12', productName: 'MacBook Pro 14" M3 Pro 512GB', sku: 'MACBOOK-PRO-14-M3', stock: 19, costPrice: 1899.00 },
      { productId: '4', productName: 'iPad Pro 12.9" M2 256GB WiFi', sku: 'IPAD-PRO-12-M2-256', stock: 8, costPrice: 1199.00 },
    ],
  },
  {
    id: 'b3',
    name: 'Pack Gaming Razer + Monitor',
    sku: 'BUNDLE-GAMING-ELITE',
    bundlePrice: 4599.00,
    isActive: false,
    components: [
      { productId: '15', productName: 'Razer Blade 15 RTX 4080 i9', sku: 'RAZER-BLADE-15-4080', stock: 3, costPrice: 2899.00 },
      { productId: '20', productName: 'Samsung Odyssey G9 49" DQHD', sku: 'SAMSUNG-ODYSSEY-G9', stock: 9, costPrice: 1099.00 },
    ],
  },
];
