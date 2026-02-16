import { useState } from 'react';
import { SourceFieldItem } from './SourceFieldItem';
import { TargetFieldSlot } from './TargetFieldSlot';

interface SourceField {
  name: string;
  sample: string;
}

interface TargetField {
  name: string;
  label: string;
  isRequired: boolean;
}

interface Mapping {
  sourceField: string;
  targetField: string;
}

interface MappingCanvasProps {
  sourceFields: SourceField[];
  targetFields: TargetField[];
  mappings: Mapping[];
  onMappingChange: (mappings: Mapping[]) => void;
}

export interface FieldColor {
  bg: string;
  border: string;
  text: string;
  badgeBg: string;
  badgeText: string;
  ring: string;
}

const FIELD_COLORS: FieldColor[] = [
  { bg: 'bg-blue-50', border: 'border-blue-400', text: 'text-blue-700', badgeBg: 'bg-blue-100', badgeText: 'text-blue-700', ring: 'ring-blue-200' },
  { bg: 'bg-emerald-50', border: 'border-emerald-400', text: 'text-emerald-700', badgeBg: 'bg-emerald-100', badgeText: 'text-emerald-700', ring: 'ring-emerald-200' },
  { bg: 'bg-violet-50', border: 'border-violet-400', text: 'text-violet-700', badgeBg: 'bg-violet-100', badgeText: 'text-violet-700', ring: 'ring-violet-200' },
  { bg: 'bg-amber-50', border: 'border-amber-400', text: 'text-amber-700', badgeBg: 'bg-amber-100', badgeText: 'text-amber-700', ring: 'ring-amber-200' },
  { bg: 'bg-rose-50', border: 'border-rose-400', text: 'text-rose-700', badgeBg: 'bg-rose-100', badgeText: 'text-rose-700', ring: 'ring-rose-200' },
  { bg: 'bg-cyan-50', border: 'border-cyan-400', text: 'text-cyan-700', badgeBg: 'bg-cyan-100', badgeText: 'text-cyan-700', ring: 'ring-cyan-200' },
  { bg: 'bg-orange-50', border: 'border-orange-400', text: 'text-orange-700', badgeBg: 'bg-orange-100', badgeText: 'text-orange-700', ring: 'ring-orange-200' },
  { bg: 'bg-teal-50', border: 'border-teal-400', text: 'text-teal-700', badgeBg: 'bg-teal-100', badgeText: 'text-teal-700', ring: 'ring-teal-200' },
  { bg: 'bg-pink-50', border: 'border-pink-400', text: 'text-pink-700', badgeBg: 'bg-pink-100', badgeText: 'text-pink-700', ring: 'ring-pink-200' },
  { bg: 'bg-indigo-50', border: 'border-indigo-400', text: 'text-indigo-700', badgeBg: 'bg-indigo-100', badgeText: 'text-indigo-700', ring: 'ring-indigo-200' },
  { bg: 'bg-lime-50', border: 'border-lime-400', text: 'text-lime-700', badgeBg: 'bg-lime-100', badgeText: 'text-lime-700', ring: 'ring-lime-200' },
  { bg: 'bg-fuchsia-50', border: 'border-fuchsia-400', text: 'text-fuchsia-700', badgeBg: 'bg-fuchsia-100', badgeText: 'text-fuchsia-700', ring: 'ring-fuchsia-200' },
];

function getColorForIndex(index: number): FieldColor {
  return FIELD_COLORS[index % FIELD_COLORS.length];
}

export function MappingCanvas({
  sourceFields,
  targetFields,
  mappings,
  onMappingChange,
}: MappingCanvasProps) {
  const [selectedSource, setSelectedSource] = useState<string | null>(null);

  const targetColorMap = new Map<string, FieldColor>();
  targetFields.forEach((field, index) => {
    targetColorMap.set(field.name, getColorForIndex(index));
  });

  const getMappingForSource = (sourceName: string) =>
    mappings.find((m) => m.sourceField === sourceName);

  const getMappingForTarget = (targetName: string) =>
    mappings.find((m) => m.targetField === targetName);

  const handleSourceSelect = (sourceName: string) => {
    if (selectedSource === sourceName) {
      setSelectedSource(null);
    } else {
      setSelectedSource(sourceName);
    }
  };

  const handleTargetAccept = (targetName: string) => {
    if (!selectedSource) return;

    const newMappings = mappings.filter(
      (m) => m.sourceField !== selectedSource && m.targetField !== targetName
    );

    newMappings.push({ sourceField: selectedSource, targetField: targetName });

    onMappingChange(newMappings);
    setSelectedSource(null);
  };

  const handleClearMapping = (targetName: string) => {
    onMappingChange(mappings.filter((m) => m.targetField !== targetName));
  };

  return (
    <div className="flex gap-4">
      {/* Source Fields Column */}
      <div className="flex-1">
        <h3 className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
          <span className="w-4 h-4 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold">
            1
          </span>
          Campos del CSV
        </h3>
        <div className="space-y-1">
          {sourceFields.map((field) => {
            const mapping = getMappingForSource(field.name);
            const color = mapping
              ? targetColorMap.get(mapping.targetField)
              : undefined;
            return (
              <SourceFieldItem
                key={field.name}
                name={field.name}
                sample={field.sample}
                isMapped={!!mapping}
                mappedTo={
                  mapping
                    ? targetFields.find((t) => t.name === mapping.targetField)?.label
                    : undefined
                }
                onSelect={() => handleSourceSelect(field.name)}
                isSelected={selectedSource === field.name}
                color={color}
              />
            );
          })}
        </div>
      </div>

      {/* Visual Connector */}
      <div className="flex flex-col items-center justify-center">
        <div className="w-px h-full bg-gradient-to-b from-transparent via-gray-300 to-transparent" />
      </div>

      {/* Target Fields Column */}
      <div className="flex-1">
        <h3 className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
          <span className="w-4 h-4 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-bold">
            2
          </span>
          Campos de Base de Datos
        </h3>
        <div className="space-y-1">
          {targetFields.map((field) => {
            const mapping = getMappingForTarget(field.name);
            const color = targetColorMap.get(field.name)!;
            return (
              <TargetFieldSlot
                key={field.name}
                name={field.name}
                label={field.label}
                isRequired={field.isRequired}
                mappedSource={mapping?.sourceField}
                onAccept={() => handleTargetAccept(field.name)}
                onClear={() => handleClearMapping(field.name)}
                isReceiving={!!selectedSource}
                color={color}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
