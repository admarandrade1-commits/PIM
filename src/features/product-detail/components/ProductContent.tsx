import { useState, useRef } from 'react';
import { ImagePlus, GripVertical, Sparkles, Loader2, ImageIcon, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs';
import { Input } from '@/shared/components/ui/input';
import { Textarea } from '@/shared/components/ui/textarea';
import { Label } from '@/shared/components/ui/label';
import { Button } from '@/shared/components/ui/button';
import { toast } from 'sonner';
import type { ProductData as Product } from '@/shared/types/product';
import { generateProductDescriptionAction } from '@/features/product-detail/services/description-action';
// import { useSetMediaCover } from '@/features/product-detail/hooks/useSetMediaCover';  // TODO: Implementar

interface ProductContentProps {
  product: Product;
  descriptions: Product['descriptions'];
  onDescriptionsChange: (d: Product['descriptions']) => void;
  pendingImages: File[];
  onAddImages: (files: File[]) => void;
}

type Lang = 'es' | 'en' | 'fr';

const langLabels: Record<Lang, string> = {
  es: '🇪🇸 Español',
  en: '🇬🇧 English',
  fr: '🇫🇷 Français',
};

export function ProductContent({
  product,
  descriptions,
  onDescriptionsChange,
  pendingImages,
  onAddImages,
}: ProductContentProps) {
  const [activeLang, setActiveLang] = useState<Lang>('es');
  const [isGenerating, setIsGenerating] = useState<
    | { type: 'description'; lang: Lang }
    | { type: 'title'; lang: Lang }
    | { type: 'all-descriptions' }
    | null
  >(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // TODO: Implementar useSetMediaCover en features/product-detail/hooks/
  const setMediaCover = (_args: unknown, _callbacks?: unknown) => {};
  const isSettingCover = false;
  const coverVariables: { mediaId?: number } | null = null;

  const handleTitleChange = (lang: Lang, value: string) => {
    onDescriptionsChange({
      ...descriptions,
      [lang]: { ...descriptions[lang], title: value },
    });
  };

  const handleDescriptionChange = (lang: Lang, value: string) => {
    onDescriptionsChange({
      ...descriptions,
      [lang]: { ...descriptions[lang], description: value },
    });
  };

  const requestGeneratedDescription = async (lang: Lang): Promise<string> => {
    const title = descriptions[lang]?.title?.trim() || product.name;
    const existingDescription = descriptions[lang]?.description?.trim();
    const domain = window.location.hostname;

    const promptLines = [
      `Genera una descripcion de producto en ${lang} orientada a SEO, clara, con subtitulos y listas.`,
      `Nombre del producto: ${title}`,
      existingDescription ? `Tomar como base: ${existingDescription}` : 'Crear contenido desde cero.',
      'Entregar contenido en HTML simple y limpio.',
    ];

    return generateProductDescriptionAction({
      chatId: `PIM-product-description-${product.id}-${lang}-${Date.now()}`,
      payload: {
        prompt: promptLines.join('\n'),
        web: true,
        productName: title,
        domain,
        productId: product.id,
      },
    });
  };

  const requestGeneratedTitle = async (lang: Lang): Promise<string> => {
    const currentTitle = descriptions[lang]?.title?.trim() || product.name;
    const currentDescription = descriptions[lang]?.description?.trim();
    const domain = window.location.hostname;

    const promptLines = [
      `Optimiza el titulo SEO de este producto en ${lang}.`,
      `Titulo actual: ${currentTitle}`,
      currentDescription ? `Contexto del producto: ${currentDescription}` : `Nombre base del producto: ${product.name}`,
      'Devolver solamente un titulo final, claro, natural y orientado a conversion.',
      'Sin comillas, sin markdown y sin texto adicional.',
    ];

    return generateProductDescriptionAction({
      chatId: `PIM-product-title-${product.id}-${lang}-${Date.now()}`,
      payload: {
        prompt: promptLines.join('\n'),
        web: true,
        productName: currentTitle,
        domain,
        productId: product.id,
      },
    });
  };

  const handleAiGenerate = async (lang: Lang) => {
    setIsGenerating({ type: 'description', lang });

    try {
      const generatedDescription = await requestGeneratedDescription(lang);

      onDescriptionsChange({
        ...descriptions,
        [lang]: { ...descriptions[lang], description: generatedDescription },
      });

      toast.success(`Descripción en ${langLabels[lang]} generada con IA`);
    } catch (error) {
      console.error('Error generating description:', error);
      toast.error(`No se pudo generar la descripción en ${langLabels[lang]}`);
    } finally {
      setIsGenerating(null);
    }
  };

  const handleAiOptimizeTitle = async (lang: Lang) => {
    setIsGenerating({ type: 'title', lang });

    try {
      const generatedTitle = (await requestGeneratedTitle(lang)).trim();

      onDescriptionsChange({
        ...descriptions,
        [lang]: { ...descriptions[lang], title: generatedTitle },
      });

      toast.success(`Título en ${langLabels[lang]} mejorado con IA`);
    } catch (error) {
      console.error('Error improving title:', error);
      toast.error(`No se pudo mejorar el título en ${langLabels[lang]}`);
    } finally {
      setIsGenerating(null);
    }
  };

  const handleGenerateAll = async () => {
    setIsGenerating({ type: 'all-descriptions' });

    try {
      const esDescription = await requestGeneratedDescription('es');
      const enDescription = await requestGeneratedDescription('en');
      const frDescription = await requestGeneratedDescription('fr');

      onDescriptionsChange({
        es: { ...descriptions.es, description: esDescription },
        en: { ...descriptions.en, description: enDescription },
        fr: { ...descriptions.fr, description: frDescription },
      });

      toast.success('Descripciones generadas en los 3 idiomas');
    } catch (error) {
      console.error('Error generating all descriptions:', error);
      toast.error('No se pudieron generar todas las descripciones');
    } finally {
      setIsGenerating(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length > 0) {
      onAddImages(files);
    }
    // Reset para poder seleccionar el mismo archivo de nuevo
    e.target.value = '';
  };

  const handleSetCover = (mediaId: number) => {
    setMediaCover(
      { productId: product.id, mediaId },
      {
        onError: () => {
          toast.error('Error al establecer la imagen como portada');
        },
      }
    );
  };

  // Galería: solo imágenes reales del servidor (media[]). No se usa thumbnail como
  // fallback porque puede ser null o el placeholder SVG, ambos causarían errores de
  // imagen corrupta en el navegador.
  const serverImages = product.media.map((m) => ({
    url: m.url,
    isCover: m.isCover,
    isPending: false as const,
    id: m.id,
  }));

  const pendingPreviews = pendingImages.map((f) => ({
    url: URL.createObjectURL(f),
    isCover: false,
    isPending: true as const,
    id: undefined,
  }));

  const allImages = [...serverImages, ...pendingPreviews];

  return (
    <div className="space-y-4">
      {/* Descripciones multiidioma */}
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
              {isGenerating?.type === 'all-descriptions' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              Generar todos los idiomas
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeLang} onValueChange={(v) => setActiveLang(v as Lang)}>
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
                  <div className="flex items-center justify-between">
                    <Label className="text-xs text-muted-foreground">Título</Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs gap-1 h-7 text-primary"
                      onClick={() => handleAiOptimizeTitle(lang)}
                      disabled={isGenerating !== null}
                    >
                      {isGenerating?.type === 'title' && isGenerating.lang === lang ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      Mejorar con IA
                    </Button>
                  </div>
                  <Input
                    value={descriptions[lang].title}
                    onChange={(e) => handleTitleChange(lang, e.target.value)}
                    className="h-9"
                  />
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
                      {isGenerating?.type === 'description' && isGenerating.lang === lang ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      Mejorar con IA
                    </Button>
                  </div>
                  <Textarea
                    value={descriptions[lang].description}
                    onChange={(e) => handleDescriptionChange(lang, e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Galería de Medios */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">Galería de Medios</CardTitle>
            <span className="text-xs text-muted-foreground">
              {product.media.length > 0
                ? `${product.media.length} guardada${product.media.length !== 1 ? 's' : ''}`
                : 'Sin imágenes guardadas'}
              {pendingImages.length > 0 && (
                <> + {pendingImages.length} pendiente{pendingImages.length !== 1 ? 's' : ''}</>
              )}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {allImages.map((img, i) => {
              const isBeingSetAsCover = isSettingCover && coverVariables?.mediaId === img.id;
              const canSetAsCover = !img.isCover && !img.isPending && img.id !== undefined;

              return (
                <div
                  key={i}
                  className={[
                    'relative group aspect-square rounded-lg border bg-muted overflow-hidden transition-all',
                    img.isCover
                      ? 'ring-2 ring-amber-400 border-amber-400'
                      : 'border-border',
                    isBeingSetAsCover ? 'opacity-60' : '',
                  ].join(' ')}
                >
                  <img
                    src={img.url}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Ocultar la imagen rota y mostrar el placeholder del contenedor
                      e.currentTarget.style.display = 'none';
                    }}
                  />

                  {/* Drag handle */}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center pointer-events-none">
                    <GripVertical className="w-5 h-5 text-foreground/0 group-hover:text-foreground/40 transition-colors" />
                  </div>

                  {/* Icono estrella siempre visible en la imagen principal */}
                  {img.isCover && (
                    <div className="absolute top-1.5 right-1.5 bg-amber-400 text-amber-900 rounded-full p-0.5">
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                  )}

                  {/* Badge "Principal" */}
                  {img.isCover && (
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-primary text-primary-foreground text-[10px] font-semibold rounded">
                      Principal
                    </span>
                  )}

                  {/* Badge "Pendiente" */}
                  {img.isPending && (
                    <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-warning text-warning-foreground text-[10px] font-semibold rounded">
                      Pendiente
                    </span>
                  )}

                  {/* Overlay hover para establecer como portada */}
                  {canSetAsCover && (
                    <button
                      type="button"
                      onClick={() => handleSetCover(img.id!)}
                      disabled={isSettingCover}
                      className="absolute inset-0 flex flex-col items-end justify-end p-1.5 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Establecer como portada"
                    >
                      <span className="bg-black/60 text-white text-[10px] font-medium px-2 py-1 rounded flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        Establecer portada
                      </span>
                    </button>
                  )}

                  {/* Spinner mientras se procesa esta imagen */}
                  {isBeingSetAsCover && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <Loader2 className="w-5 h-5 text-white animate-spin drop-shadow" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Estado vacío: se muestra cuando no hay imágenes guardadas ni pendientes */}
            {allImages.length === 0 && (
              <div className="col-span-3 aspect-3/1 rounded-lg border border-dashed border-border bg-muted/30 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <ImageIcon className="w-8 h-8 text-muted-foreground/40" />
                <span className="text-xs">Este producto no tiene imágenes todavía</span>
              </div>
            )}

            {/* Botón de añadir imagen */}
            <label className="aspect-square rounded-lg border-2 border-dashed border-border hover:border-primary/50 bg-muted/30 flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                multiple
                className="hidden"
                onChange={handleFileChange}
              />
              <ImagePlus className="w-5 h-5" />
              <span className="text-[10px] font-medium">Añadir</span>
            </label>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
