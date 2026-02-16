import { useState } from 'react';
import { ArrowLeft, ArrowRight, Upload } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ImporterStepper } from '@/components/importer/ImporterStepper';
import { MappingCanvas } from '@/components/importer/MappingCanvas';
import { DataPreviewTable } from '@/components/importer/DataPreviewTable';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const steps = [
  { id: 'upload', label: 'Subir Archivo' },
  { id: 'map', label: 'Mapear Columnas' },
  { id: 'validate', label: 'Validar' },
  { id: 'finish', label: 'Finalizar' },
];

// Mock CSV source fields
const sourceFields = [
  { name: 'Ref_ID', sample: 'SM-S928B-256' },
  { name: 'Prod_Name', sample: 'Samsung Galaxy S24 Ultra' },
  { name: 'Cost', sample: '1089.00' },
  { name: 'Sale_Price', sample: '1399.00' },
  { name: 'Stock_Qty', sample: '145' },
  { name: 'Brand_Name', sample: 'Samsung' },
  { name: 'EAN_Code', sample: '8806095373287' },
  { name: 'Category', sample: 'Smartphones' },
];

// Target database fields
const targetFields = [
  { name: 'sku', label: 'SKU', isRequired: true },
  { name: 'name', label: 'Nombre', isRequired: true },
  { name: 'costPrice', label: 'Precio Coste', isRequired: false },
  { name: 'salePrice', label: 'Precio Venta', isRequired: false },
  { name: 'stock', label: 'Stock', isRequired: false },
  { name: 'brand', label: 'Marca', isRequired: false },
  { name: 'ean', label: 'EAN', isRequired: false },
  { name: 'category', label: 'Categoría', isRequired: false },
];

// Mock source data for preview
const mockSourceData = [
  { Ref_ID: 'SM-S928B-256', Prod_Name: 'Samsung Galaxy S24 Ultra 256GB', Cost: '1089.00', Sale_Price: '1399.00', Stock_Qty: '145', Brand_Name: 'Samsung', EAN_Code: '8806095373287', Category: 'Smartphones' },
  { Ref_ID: 'IPHONE15PRO-256', Prod_Name: 'iPhone 15 Pro 256GB Titanio', Cost: '1149.00', Sale_Price: '1319.00', Stock_Qty: '67', Brand_Name: 'Apple', EAN_Code: '194253401834', Category: 'Smartphones' },
  { Ref_ID: 'LNV-TP-X1C-G11', Prod_Name: 'Lenovo ThinkPad X1 Carbon Gen 11', Cost: '1589.00', Sale_Price: '1899.00', Stock_Qty: '23', Brand_Name: 'Lenovo', EAN_Code: '196802389544', Category: 'Laptops' },
  { Ref_ID: 'IPAD-PRO-12-M2', Prod_Name: 'iPad Pro 12.9" M2 256GB', Cost: '1199.00', Sale_Price: '1449.00', Stock_Qty: '8', Brand_Name: 'Apple', EAN_Code: '194253265511', Category: 'Tablets' },
  { Ref_ID: 'SM-TAB-S9U-256', Prod_Name: 'Samsung Galaxy Tab S9 Ultra', Cost: '1099.00', Sale_Price: '1299.00', Stock_Qty: '34', Brand_Name: 'Samsung', EAN_Code: '8806095073149', Category: 'Tablets' },
  { Ref_ID: 'PIXEL-8-PRO-256', Prod_Name: 'Google Pixel 8 Pro 256GB', Cost: '899.00', Sale_Price: '1099.00', Stock_Qty: '56', Brand_Name: 'Google', EAN_Code: '840244702014', Category: 'Smartphones' },
];

interface Mapping {
  sourceField: string;
  targetField: string;
}

export default function ImporterPage() {
  const [currentStep] = useState(1); // Currently on "Map Columns"
  const [mappings, setMappings] = useState<Mapping[]>([
    // Pre-map some obvious fields for demo
    { sourceField: 'Ref_ID', targetField: 'sku' },
    { sourceField: 'Prod_Name', targetField: 'name' },
  ]);

  const requiredFieldsMapped = targetFields
    .filter((f) => f.isRequired)
    .every((f) => mappings.some((m) => m.targetField === f.name));

  const handleNext = () => {
    if (!requiredFieldsMapped) {
      toast.error('Debes mapear todos los campos requeridos');
      return;
    }
    toast.success('Mapeo completado. Siguiente paso: Validación');
  };

  const handleBack = () => {
    toast.info('Volviendo al paso anterior...');
  };

  return (
    <MainLayout>
      <div className="min-h-full bg-slate-50">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Upload className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-slate-900">
                  Importar Productos
                </h1>
                <p className="text-sm text-slate-500">
                  proveedor_ingram_enero2025.csv • 1,248 productos
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Atrás
              </Button>
              <Button onClick={handleNext} disabled={!requiredFieldsMapped}>
                Siguiente
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Stepper */}
          <ImporterStepper steps={steps} currentStep={currentStep} />
        </header>

        {/* Main Content */}
        <div className="p-6">
          {/* Mapping Area */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Mapeo de Columnas
                </h2>
                <p className="text-sm text-slate-500">
                  Haz clic en un campo del CSV y luego en el campo de destino
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-slate-600">Mapeado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-slate-600">Requerido</span>
                </div>
              </div>
            </div>

            <MappingCanvas
              sourceFields={sourceFields}
              targetFields={targetFields}
              mappings={mappings}
              onMappingChange={setMappings}
            />
          </div>

          {/* Data Preview */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Vista Previa de Datos
            </h2>
            <DataPreviewTable
              sourceData={mockSourceData}
              mappings={mappings}
              targetFields={targetFields}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
