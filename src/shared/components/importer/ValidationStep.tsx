import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { cn } from '@/shared/utils/utils';

interface Mapping {
  sourceField: string;
  targetField: string;
}

interface TargetField {
  name: string;
  label: string;
  isRequired: boolean;
}

interface ValidationStepProps {
  parsedRows: Record<string, string>[];
  mappings: Mapping[];
  targetFields: TargetField[];
}

const PAGE_SIZE = 20;

const NUMERIC_FIELDS = new Set(['costPrice', 'salePrice', 'stock']);

export function ValidationStep({ parsedRows, mappings, targetFields }: ValidationStepProps) {
  const [currentPage, setCurrentPage] = useState(1);

  // Only show target fields that have an active mapping
  const mappedTargetFields = targetFields.filter((tf) =>
    mappings.some((m) => m.targetField === tf.name)
  );

  const totalPages = Math.max(1, Math.ceil(parsedRows.length / PAGE_SIZE));
  const pageStart = (currentPage - 1) * PAGE_SIZE; // 0-based index
  const pageEnd = Math.min(pageStart + PAGE_SIZE, parsedRows.length);
  const pageRows = parsedRows.slice(pageStart, pageEnd);

  const getValueForTarget = (row: Record<string, string>, targetName: string): string => {
    const mapping = mappings.find((m) => m.targetField === targetName);
    if (!mapping) return '';
    return row[mapping.sourceField] ?? '';
  };

  if (parsedRows.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-16 flex flex-col items-center justify-center text-center">
        <p className="text-slate-500 text-sm">No hay datos para validar. Vuelve al paso anterior y sube un archivo CSV.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {/* Summary bar */}
      <div className="bg-white rounded-xl border border-slate-200 px-5 py-4">
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs">
              {parsedRows.length}
            </span>
            <span className="text-slate-600 font-medium">Total productos</span>
          </div>
          <div className="w-px h-5 bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-slate-900 font-semibold">
              {mappedTargetFields.length}
            </span>
            <span className="text-slate-500">de</span>
            <span className="text-slate-900 font-semibold">{targetFields.length}</span>
            <span className="text-slate-600 font-medium">campos mapeados</span>
          </div>
          <div className="w-px h-5 bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-slate-600 font-medium">
              Página <span className="text-slate-900 font-semibold">{currentPage}</span> de{' '}
              <span className="text-slate-900 font-semibold">{totalPages}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Active mappings legend */}
      {mappedTargetFields.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 px-5 py-3">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Mapeos activos
          </p>
          <div className="flex flex-wrap gap-2">
            {mappedTargetFields.map((tf) => {
              const mapping = mappings.find((m) => m.targetField === tf.name);
              if (!mapping) return null;
              return (
                <span
                  key={tf.name}
                  className={cn(
                    'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium',
                    tf.isRequired
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  )}
                >
                  <span className="font-mono">{mapping.sourceField}</span>
                  <span className="opacity-50 mx-0.5">→</span>
                  <span>{tf.label}</span>
                  {tf.isRequired && (
                    <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
                  )}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Data table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider w-12">
                  #
                </th>
                {mappedTargetFields.map((tf) => (
                  <th
                    key={tf.name}
                    className={cn(
                      'px-3 py-2.5 text-xs font-semibold text-slate-500 uppercase tracking-wider',
                      NUMERIC_FIELDS.has(tf.name) ? 'text-right' : 'text-left'
                    )}
                  >
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      {NUMERIC_FIELDS.has(tf.name) ? (
                        <span className="ml-auto flex items-center gap-1.5">
                          {tf.label}
                          {tf.isRequired && (
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block flex-shrink-0" />
                          )}
                        </span>
                      ) : (
                        <>
                          {tf.label}
                          {tf.isRequired && (
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block flex-shrink-0" />
                          )}
                        </>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageRows.map((row, relativeIndex) => {
                const absoluteIndex = pageStart + relativeIndex;
                return (
                  <tr key={absoluteIndex} className="hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-2 text-xs text-slate-400 font-mono">
                      {absoluteIndex + 1}
                    </td>
                    {mappedTargetFields.map((tf) => {
                      const value = getValueForTarget(row, tf.name);
                      const isEmpty = value === '' || value === undefined;
                      const isNumeric = NUMERIC_FIELDS.has(tf.name);
                      return (
                        <td
                          key={tf.name}
                          className={cn(
                            'px-3 py-2 text-sm',
                            isEmpty
                              ? 'text-slate-300'
                              : tf.name === 'sku'
                              ? 'font-mono text-slate-700'
                              : isNumeric
                              ? 'font-mono text-slate-800 text-right tabular-nums'
                              : 'text-slate-800',
                            isNumeric && !isEmpty ? 'text-right' : ''
                          )}
                        >
                          {isEmpty ? '-' : value}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 flex items-center justify-between gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="flex items-center gap-1.5"
          >
            <ChevronLeft className="w-4 h-4" />
            Anterior
          </Button>

          <p className="text-sm text-slate-500 text-center">
            <span className="font-medium text-slate-700">
              Página {currentPage} de {totalPages}
            </span>
            <span className="mx-2 text-slate-300">·</span>
            Filas{' '}
            <span className="font-medium text-slate-700">
              {pageStart + 1}–{pageEnd}
            </span>{' '}
            de{' '}
            <span className="font-medium text-slate-700">{parsedRows.length}</span>
          </p>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="flex items-center gap-1.5"
          >
            Siguiente
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

    </div>
  );
}
