import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Switch } from "@/shared/components/ui/switch";
import {
  Download,
  Share2,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ChevronDown,
  ChevronUp,
  ImageOff,
} from "lucide-react";
import { ChannelCard } from "./ChannelCard";
import { toast } from "sonner";

interface ValidationIssue {
  type: 'warning' | 'error';
  icon: React.ReactNode;
  message: string;
  count: number;
  skus: string[];
}

const feedValidations: Record<string, ValidationIssue[]> = {
  google: [
    { type: 'warning', icon: <AlertTriangle className="w-4 h-4 text-warning" />, message: 'Productos sin EAN (serán rechazados por Google Shopping)', count: 50, skus: ['HP-SPECTRE-X360-14', 'ASUS-ROG-FLOW-Z13', 'NOTHING-PHONE2-256'] },
    { type: 'warning', icon: <ImageOff className="w-4 h-4 text-warning" />, message: 'Productos sin imagen principal', count: 12, skus: ['SM-TAB-S9U-256', 'ONEPLUS-12-256-GR'] },
  ],
  amazon: [
    { type: 'error', icon: <XCircle className="w-4 h-4 text-destructive" />, message: 'Productos bloqueados por reglas de canal', count: 3, skus: ['IPHONE15PRO-256-TI', 'ONEPLUS-12-256-GR', 'ACER-SWIFT-GO-14'] },
    { type: 'warning', icon: <AlertTriangle className="w-4 h-4 text-warning" />, message: 'Productos con margen inferior al 10%', count: 4, skus: ['IPHONE15PRO-256-TI', 'IPAD-PRO-12-M2-256', 'ONEPLUS-12-256-GR', 'ACER-SWIFT-GO-14'] },
  ],
  discoazul: [
    { type: 'warning', icon: <ImageOff className="w-4 h-4 text-warning" />, message: 'Productos sin imagen principal', count: 12, skus: ['SM-TAB-S9U-256', 'ONEPLUS-12-256-GR'] },
  ],
  csv: [],
};

export function ExportDialog() {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [excludeOutOfStock, setExcludeOutOfStock] = useState(true);
  const [mainLanguage, setMainLanguage] = useState("ES");
  const [expandedIssue, setExpandedIssue] = useState<number | null>(null);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setIsOpen(false);
      setStep(1);
      setSelectedChannel(null);
      setExpandedIssue(null);
      toast.success("Exportación iniciada", {
        description: `Los datos se están enviando a ${
          selectedChannel === "csv" ? "tu descarga" : selectedChannel
        }.`,
        icon: <CheckCircle2 className="w-4 h-4" />,
      });
    }, 2000);
  };

  const validationIssues = selectedChannel ? (feedValidations[selectedChannel] || []) : [];
  const hasErrors = validationIssues.some((v) => v.type === 'error');

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-sky-200 dark:border-sky-800 bg-white/70 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800 text-sky-700 dark:text-sky-300 text-sm font-medium backdrop-blur-sm shadow-sm transition-all">
          <Download className="w-4 h-4" />
          Exportar
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {step === 1
              ? "Selecciona Canal de Destino"
              : "Configuración de Exportación"}
          </DialogTitle>
          <DialogDescription>
            {step === 1
              ? "Elige dónde quieres enviar o descargar la información de los productos seleccionados."
              : "Ajusta los últimos detalles antes de enviar los datos."}
          </DialogDescription>
        </DialogHeader>

        {/* STEP 1: VISUAL SELECTION */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <ChannelCard id="google" title="Google Shopping" description="Sincroniza con Google Merchant Center" icon="google" isSelected={selectedChannel === "google"} onClick={() => setSelectedChannel("google")} />
              <ChannelCard id="amazon" title="Amazon" description="Envía a tu cuenta de Amazon Seller" icon="amazon" isSelected={selectedChannel === "amazon"} onClick={() => setSelectedChannel("amazon")} />
              <ChannelCard id="discoazul" title="DiscoAzul API" description="Exporta a tu proveedor DiscoAzul" icon="server" isSelected={selectedChannel === "discoazul"} onClick={() => setSelectedChannel("discoazul")} />
              <ChannelCard id="csv" title="Descargar CSV" description="Obtén un archivo para importar localmente" icon="csv" isSelected={selectedChannel === "csv"} onClick={() => setSelectedChannel("csv")} />
            </div>
          </div>
        )}

        {/* STEP 2: CONFIGURATION + VALIDATION */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Feed Validation Alerts */}
            {validationIssues.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Validación del Feed
                </h4>
                {validationIssues.map((issue, idx) => (
                  <div key={idx} className={`rounded-lg border p-3 ${issue.type === 'error' ? 'border-destructive/40 bg-destructive/5' : 'border-warning/40 bg-warning/5'}`}>
                    <button
                      className="flex items-center justify-between w-full text-left"
                      onClick={() => setExpandedIssue(expandedIssue === idx ? null : idx)}
                    >
                      <div className="flex items-center gap-2 text-sm">
                        {issue.icon}
                        <span>{issue.count} {issue.message}</span>
                      </div>
                      {expandedIssue === idx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {expandedIssue === idx && (
                      <div className="mt-2 pl-6 text-xs text-muted-foreground space-y-0.5">
                        {issue.skus.map((sku) => (
                          <p key={sku} className="font-data">{sku}</p>
                        ))}
                        {issue.count > issue.skus.length && (
                          <p className="text-muted-foreground">... y {issue.count - issue.skus.length} más</p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Summary Card */}
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <h4 className="font-semibold text-foreground mb-3">Resumen</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Destino:</span>
                  <span className="font-medium text-foreground">
                    {selectedChannel === "csv" ? "Descargar CSV" : selectedChannel === "google" ? "Google Shopping" : selectedChannel === "amazon" ? "Amazon" : "DiscoAzul API"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Productos:</span>
                  <span className="font-medium text-foreground">3 Seleccionados</span>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Solo con Stock</Label>
                  <p className="text-sm text-muted-foreground mt-1">Excluir productos agotados del feed.</p>
                </div>
                <Switch checked={excludeOutOfStock} onCheckedChange={setExcludeOutOfStock} />
              </div>

              {selectedChannel === "google" && (
                <div className="border-t border-border pt-4">
                  <Label className="text-base font-medium">Idioma Principal</Label>
                  <p className="text-sm text-muted-foreground mt-1 mb-3">Usar traducciones en Español (ES).</p>
                  <select
                    value={mainLanguage}
                    onChange={(e) => setMainLanguage(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground"
                  >
                    <option value="ES">Español (ES)</option>
                    <option value="EN">English (EN)</option>
                    <option value="FR">Français (FR)</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        )}

        <DialogFooter className="flex items-center justify-between">
          <div>
            {step === 2 && (
              <Button variant="ghost" onClick={() => { setStep(1); setExpandedIssue(null); }}>
                Atrás
              </Button>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>Cancelar</Button>
            {step === 1 ? (
              <Button onClick={() => setStep(2)} disabled={!selectedChannel}>Continuar</Button>
            ) : (
              <Button onClick={handleExport} disabled={isExporting} variant={hasErrors ? 'destructive' : 'default'}>
                {isExporting ? (
                  <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Enviando...</>
                ) : hasErrors ? (
                  <><AlertTriangle className="w-4 h-4 mr-2" />Exportar igualmente</>
                ) : (
                  <>{selectedChannel === "csv" ? <Download className="w-4 h-4 mr-2" /> : <Share2 className="w-4 h-4 mr-2" />}{selectedChannel === "csv" ? "Descargar" : "Sincronizar"}</>
                )}
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
