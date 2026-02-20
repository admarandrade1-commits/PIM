import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileUp, Upload } from 'lucide-react';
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

// Mock CSV source fields (will come from parsed CSV in the future)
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

// Target database fields — obligatorios primero
const targetFields = [
  { name: 'sku', label: 'SKU', isRequired: true },
  { name: 'name', label: 'Nombre', isRequired: true },
  { name: 'costPrice', label: 'Precio Coste', isRequired: true },
  { name: 'stock', label: 'Stock', isRequired: true },
  { name: 'brand', label: 'Marca', isRequired: true },
  { name: 'salePrice', label: 'Precio Venta', isRequired: false },
  { name: 'ean', label: 'EAN', isRequired: false },
  { name: 'category', label: 'Categoría', isRequired: false },
];

// Mock source data for preview (will come from parsed CSV in the future)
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
  const [currentStep, setCurrentStep] = useState(0);
  const [maxReachedStep, setMaxReachedStep] = useState(0);
  const [completedUpToStep, setCompletedUpToStep] = useState(-1);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [rowCount, setRowCount] = useState<number | null>(null);
  const [mappings, setMappings] = useState<Mapping[]>([
    { sourceField: 'Ref_ID', targetField: 'sku' },
    { sourceField: 'Prod_Name', targetField: 'name' },
  ]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const requiredFieldsMapped = targetFields
    .filter((f) => f.isRequired)
    .every((f) => mappings.some((m) => m.targetField === f.name));

  const isNextDisabled =
    currentStep === 0 ? selectedFile === null :
    currentStep === 1 ? !requiredFieldsMapped :
    false;

  const handleNext = () => {
    if (currentStep === 0) {
      const next = 1;
      setCurrentStep(next);
      setMaxReachedStep((prev) => Math.max(prev, next));
      setCompletedUpToStep((prev) => Math.max(prev, 0));
    } else if (currentStep === 1) {
      if (!requiredFieldsMapped) {
        toast.error('Debes mapear todos los campos requeridos');
        return;
      }
      toast.success('Mapeo completado. Siguiente paso: Validación');
      const next = 2;
      setCurrentStep(next);
      setMaxReachedStep((prev) => Math.max(prev, next));
      setCompletedUpToStep((prev) => Math.max(prev, 1));
    } else if (currentStep < steps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      setMaxReachedStep((prev) => Math.max(prev, next));
      setCompletedUpToStep((prev) => Math.max(prev, currentStep));
    } else {
      toast.info('Próximamente...');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const processFile = (file: File) => {
    if (!file.name.toLowerCase().endsWith('.csv')) {
      toast.error('Solo se aceptan archivos .csv');
      return;
    }
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').filter((l) => l.trim() !== '');
      setRowCount(Math.max(0, lines.length - 1));
    };
    reader.readAsText(file);
  };

  const handleUploadCSV = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  return (
    <MainLayout>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={handleFileChange}
      />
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
                {selectedFile && (
                  <p className="text-sm text-slate-500">
                    {selectedFile.name}
                    {rowCount !== null && ` • ${rowCount.toLocaleString()} productos`}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Atrás
              </Button>
              <Button onClick={handleNext} disabled={isNextDisabled}>
                Siguiente
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Stepper */}
          <ImporterStepper steps={steps} currentStep={currentStep} maxReachedStep={maxReachedStep} completedUpToStep={completedUpToStep} onStepClick={setCurrentStep} />
        </header>

        {/* Main Content */}
        <div className="p-6">

          {/* Step 0: Upload */}
          {currentStep === 0 && (
            <div
              className={`bg-white rounded-xl border-2 border-dashed p-16 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                isDragging
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/30'
              }`}
              onClick={handleUploadCSV}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {selectedFile ? (
                <>
                  <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900">{selectedFile.name}</h3>
                  <p className="text-slate-500 mt-1">
                    {rowCount !== null
                      ? `${rowCount.toLocaleString()} productos detectados`
                      : 'Analizando archivo...'}
                  </p>
                  <p className="text-sm text-blue-600 mt-4">
                    Haz clic para cambiar el archivo o pulsa Siguiente para continuar
                  </p>
                </>
              ) : (
                <>
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                    <Upload className="w-10 h-10 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Sube tu archivo CSV
                  </h3>
                  <p className="text-slate-500 mt-2 max-w-md">
                    Arrastra aquí el fichero de catálogo de tu proveedor o haz clic para seleccionarlo
                  </p>
                  <Button className="mt-6" onClick={(e) => { e.stopPropagation(); handleUploadCSV(); }}>
                    <FileUp className="w-4 h-4 mr-2" />
                    Seleccionar archivo
                  </Button>
                  <p className="text-xs text-slate-400 mt-3">Solo archivos .csv</p>
                </>
              )}
            </div>
          )}

          {/* Step 1: Map Columns */}
          {currentStep === 1 && (
            <>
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
            </>
          )}

          {/* Step 2+: Placeholder */}
          {currentStep >= 2 && (
            <div className="bg-white rounded-xl border border-slate-200 p-16 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {steps[currentStep]?.label ?? 'Próximamente'}
              </h3>
              <p className="text-slate-500 mt-2">Esta etapa estará disponible próximamente</p>
            </div>
          )}

        </div>
      </div>
    </MainLayout>
  );
}
