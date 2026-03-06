import { cn } from '@/shared/utils/utils';

interface Mapping {
  sourceField: string;
  targetField: string;
}

interface DataPreviewTableProps {
  sourceData: Record<string, string>[];
  mappings: Mapping[];
  targetFields: { name: string; label: string }[];
}

export function DataPreviewTable({
  sourceData,
  mappings,
  targetFields,
}: DataPreviewTableProps) {
  // Get mapped target fields in order
  const mappedFields = targetFields.filter((tf) =>
    mappings.some((m) => m.targetField === tf.name)
  );

  // Function to get source value for a target field
  const getValueForTarget = (row: Record<string, string>, targetName: string) => {
    const mapping = mappings.find((m) => m.targetField === targetName);
    if (!mapping) return '-';
    return row[mapping.sourceField] || '-';
  };

  if (mappedFields.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <p className="text-gray-500">
          Asigna campos para ver una vista previa de los datos
        </p>
      </div>
    );
  }

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-200">
              <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                #
              </th>
              {mappedFields.map((field) => (
                <th
                  key={field.name}
                  className="px-3 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
                >
                  {field.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sourceData.slice(0, 5).map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-3 py-2 text-sm text-gray-400 font-mono">
                  {index + 1}
                </td>
                {mappedFields.map((field) => (
                  <td
                    key={field.name}
                    className={cn(
                      'px-3 py-2 text-sm',
                      field.name === 'sku' ? 'font-mono text-gray-700' : 'text-gray-900'
                    )}
                  >
                    {getValueForTarget(row, field.name)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-gray-50 px-4 py-2 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Mostrando {Math.min(5, sourceData.length)} de {sourceData.length} filas
        </p>
      </div>
    </div>
  );
}
