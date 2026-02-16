import { useState } from 'react';
import { ImagePlus, GripVertical, Sparkles, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { Product } from '@/data/mockProducts';

interface ProductContentProps {
  product: Product;
}

type Lang = 'es' | 'en' | 'fr';

const langLabels: Record<Lang, string> = {
  es: '🇪🇸 Español',
  en: '🇬🇧 English',
  fr: '🇫🇷 Français',
};

const aiDescriptions: Record<Lang, string> = {
  es: 'Descubre el rendimiento sin compromisos con este dispositivo de última generación. Su diseño premium combina potencia bruta con una experiencia visual inmersiva gracias a su pantalla OLED de alta resolución. Ideal para profesionales y entusiastas que buscan lo mejor del mercado. Disfruta de una autonomía excepcional y conectividad avanzada. Disponible en DiscoAzul con envío rápido y garantía oficial.',
  en: 'Experience uncompromising performance with this cutting-edge device. Its premium design combines raw power with an immersive visual experience thanks to its high-resolution OLED display. Perfect for professionals and enthusiasts seeking the best on the market. Enjoy exceptional battery life and advanced connectivity. Available at DiscoAzul with fast shipping and official warranty.',
  fr: 'Découvrez des performances sans compromis avec cet appareil de dernière génération. Son design premium combine puissance brute et expérience visuelle immersive grâce à son écran OLED haute résolution. Idéal pour les professionnels et passionnés à la recherche du meilleur. Profitez d\'une autonomie exceptionnelle et d\'une connectivité avancée. Disponible sur DiscoAzul avec livraison rapide et garantie officielle.',
};

export function ProductContent({ product }: ProductContentProps) {
  const [activeLang, setActiveLang] = useState<Lang>('es');
  const [isGenerating, setIsGenerating] = useState<Lang | 'all' | null>(null);
  const [descriptions, setDescriptions] = useState(product.descriptions);

  const handleAiGenerate = (lang: Lang) => {
    setIsGenerating(lang);
    setTimeout(() => {
      setDescriptions((prev) => ({
        ...prev,
        [lang]: { ...prev[lang], description: aiDescriptions[lang] },
      }));
      setIsGenerating(null);
      toast.success(`Descripción en ${langLabels[lang]} generada con IA`);
    }, 2000);
  };

  const handleGenerateAll = () => {
    setIsGenerating('all');
    setTimeout(() => {
      setDescriptions({
        es: { ...descriptions.es, description: aiDescriptions.es },
        en: { ...descriptions.en, description: aiDescriptions.en },
        fr: { ...descriptions.fr, description: aiDescriptions.fr },
      });
      setIsGenerating(null);
      toast.success('Descripciones generadas en los 3 idiomas');
    }, 3000);
  };

  const galleryImages = [product.thumbnail, '/placeholder.svg', '/placeholder.svg', '/placeholder.svg', '/placeholder.svg', '/placeholder.svg'];

  return (
    <div className="space-y-4">
      {/* Multi-language descriptions */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">Descripciones</CardTitle>
            <Button
              variant="outline"
              size="sm"
              className="text-xs gap-1.5"
              onClick={handleGenerateAll}
              disabled={isGenerating !== null}
            >
              {isGenerating === 'all' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              Generar todos los idiomas
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs
            value={activeLang}
            onValueChange={(v) => setActiveLang(v as Lang)}
          >
            <TabsList className="mb-4">
              {(Object.keys(langLabels) as Lang[]).map((lang) => (
                <TabsTrigger key={lang} value={lang} className="text-xs">
                  {langLabels[lang]}
                </TabsTrigger>
              ))}
            </TabsList>

            {(Object.keys(langLabels) as Lang[]).map((lang) => (
              <TabsContent key={lang} value={lang} className="space-y-4 mt-0">
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Título</Label>
                  <Input defaultValue={descriptions[lang].title} className="h-9" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs text-muted-foreground">Descripción</Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs gap-1 h-7 text-primary"
                      onClick={() => handleAiGenerate(lang)}
                      disabled={isGenerating !== null}
                    >
                      {isGenerating === lang ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      Mejorar con IA
                    </Button>
                  </div>
                  <Textarea
                    value={descriptions[lang].description}
                    onChange={(e) =>
                      setDescriptions((prev) => ({
                        ...prev,
                        [lang]: { ...prev[lang], description: e.target.value },
                      }))
                    }
                    rows={4}
                    className="resize-none"
                  />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Media Gallery */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">Galería de Medios</CardTitle>
            <span className="text-xs text-muted-foreground">{galleryImages.length} imágenes</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {galleryImages.map((img, i) => (
              <div key={i} className="relative group aspect-square rounded-lg border border-border bg-muted overflow-hidden cursor-grab">
                <img src={img} alt={`Imagen ${i + 1}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center">
                  <GripVertical className="w-5 h-5 text-foreground/0 group-hover:text-foreground/40 transition-colors" />
                </div>
                {i === 0 && (
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-primary text-primary-foreground text-[10px] font-semibold rounded">
                    Principal
                  </span>
                )}
              </div>
            ))}
            <button className="aspect-square rounded-lg border-2 border-dashed border-border hover:border-primary/50 bg-muted/30 flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary transition-colors">
              <ImagePlus className="w-5 h-5" />
              <span className="text-[10px] font-medium">Añadir</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
