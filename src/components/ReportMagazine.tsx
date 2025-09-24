"use client";
import { useMemo } from "react";
import type { Story, Exhibit } from "@/types/story";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ReportMagazine({ story }: { story: Story }) {
  const figureIndex = useMemo(() => {
    const map = new Map<string, number>();
    story.exhibits.forEach((ex, i) => map.set(ex.id, i + 1));
    return map;
  }, [story.exhibits]);

  const footnoteIndex = useMemo(() => {
    const map = new Map<string, number>();
    (story.footnotes ?? []).forEach((fn, i) => map.set(fn.id, i + 1));
    return map;
  }, [story.footnotes]);

  const figLabel = (id: string) => `Figure ${figureIndex.get(id) ?? "?"}`;
  const fnMark = (id: string) => `^${footnoteIndex.get(id) ?? "?"}`;

  return (
    <article className="report-container py-12">
      {/* Cover */}
      <header className="report-section text-center">
        <div className="mb-8">
          <h1 className="report-title mb-4">{story.title}</h1>
          <div className="flex items-center justify-center gap-4 report-meta">
            <span>{new Date(story.meta.createdAt).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
            <span>•</span>
            <span>{story.meta.author ?? "Research Team"}</span>
          </div>
        </div>
      </header>

      {/* Abstract */}
      <section className="report-section">
        <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <h2 className="report-subtitle mb-4">Abstract</h2>
          <p className="report-body text-lg leading-relaxed">{story.abstract}</p>
        </Card>
      </section>

      {/* Executive Summary */}
      <section className="report-section">
        <h2 className="report-subtitle mb-6">Executive Summary</h2>
        <div className="space-y-3">
          {story.executiveSummary.map((bullet, i) => (
            <div key={i} className="flex items-start gap-3">
              <Badge variant="secondary" className="mt-1 px-2 py-1 text-xs">
                {i + 1}
              </Badge>
              <p className="report-body flex-1">{bullet}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Table of Contents */}
      <section className="report-section">
        <Card className="p-6">
          <h2 className="report-heading mb-4">Contents</h2>
          <nav className="space-y-2">
            {story.chapters.map((ch, i) => (
              <div key={ch.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                <a 
                  href={`#${ch.id}`} 
                  className="report-body hover:text-primary transition-colors font-medium"
                >
                  {i + 1}. {ch.title}
                </a>
                <span className="report-caption">{ch.claims.length} insights</span>
              </div>
            ))}
            {story.scenarios?.length && (
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <a href="#scenarios" className="report-body hover:text-primary transition-colors font-medium">
                  Forecasts & Scenarios
                </a>
                <span className="report-caption">{story.scenarios.length} scenarios</span>
              </div>
            )}
            <div className="flex items-center justify-between py-2">
              <a href="#appendix" className="report-body hover:text-primary transition-colors font-medium">
                Appendix
              </a>
              <span className="report-caption">{story.sources.length} sources</span>
            </div>
          </nav>
        </Card>
      </section>

      {/* Chapters */}
      {story.chapters.map((ch, ci) => (
        <section key={ch.id} id={ch.id} className="report-section break-inside-avoid">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <Badge className="px-3 py-1 bg-primary text-primary-foreground">
                Chapter {ci + 1}
              </Badge>
            </div>
            <h2 className="report-title">{ch.title}</h2>
            {ch.intro && (
              <p className="report-body text-lg mt-4 text-gray-600 leading-relaxed">{ch.intro}</p>
            )}
          </div>

          <div className="space-y-12">
            {ch.claims.map(cl => (
              <Card key={cl.id} className="p-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="report-heading mb-3">{cl.thesis}</h3>
                    <p className="report-body text-lg font-medium text-gray-700">{cl.summary}</p>
                    {cl.confidence && (
                      <div className="mt-3 flex items-center gap-2">
                        <span className="report-caption">Confidence:</span>
                        <Badge variant={cl.confidence > 0.8 ? "default" : cl.confidence > 0.6 ? "secondary" : "outline"}>
                          {Math.round(cl.confidence * 100)}%
                        </Badge>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    {cl.discussion.map((para, i) => (
                      <p key={i} className="report-body">{para}</p>
                    ))}
                  </div>

                  {cl.implications?.length && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 mb-2">Key Implications</h4>
                      <ul className="space-y-1">
                        {cl.implications.map((imp, i) => (
                          <li key={i} className="report-body text-green-700 flex items-start gap-2">
                            <span className="text-green-500 mt-1">→</span>
                            {imp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {cl.counterpoints?.length && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h4 className="font-semibold text-orange-800 mb-2">Counterpoints</h4>
                      <ul className="space-y-1">
                        {cl.counterpoints.map((cp, i) => (
                          <li key={i} className="report-body text-orange-700 flex items-start gap-2">
                            <span className="text-orange-500 mt-1">⚠</span>
                            {cp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {cl.exhibits.length > 0 && (
                    <div className="space-y-6 mt-8">
                      <h4 className="font-semibold text-gray-800">Supporting Evidence</h4>
                      <div className="grid gap-6">
                        {cl.exhibits.map(eid => {
                          const ex = story.exhibits.find(e => e.id === eid);
                          if (!ex) return null;
                          return (
                            <Card key={eid} className="p-6 bg-gray-50">
                              <div className="space-y-4">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <p className="report-caption font-medium text-primary">
                                      {figLabel(eid)}
                                    </p>
                                    <h5 className="font-semibold text-gray-800">{ex.title}</h5>
                                  </div>
                                  <Badge variant="outline" className="text-xs">
                                    {ex.type}
                                  </Badge>
                                </div>

                                {ex.type === "quote" && ex.quote && (
                                  <blockquote className="border-l-4 border-primary pl-4 py-2 bg-white rounded-r">
                                    <p className="report-body italic">"{ex.quote.text}"</p>
                                    {ex.quote.speaker && (
                                      <cite className="report-caption block mt-2">— {ex.quote.speaker}</cite>
                                    )}
                                  </blockquote>
                                )}

                                {ex.type === "stat" && ex.stat && (
                                  <div className="bg-white p-6 rounded-lg text-center">
                                    <div className="text-4xl font-bold text-primary mb-2">{ex.stat.value}</div>
                                    <div className="report-body font-medium">{ex.stat.label}</div>
                                    {ex.stat.delta && (
                                      <div className="report-caption mt-1">{ex.stat.delta}</div>
                                    )}
                                  </div>
                                )}

                                {ex.type === "table" && ex.table && (
                                  <div className="bg-white rounded-lg overflow-hidden">
                                    <div className="overflow-x-auto">
                                      <table className="w-full text-sm">
                                        <thead>
                                          <tr className="bg-gray-100">
                                            {ex.table.columns.map(col => (
                                              <th key={col} className="text-left px-4 py-3 font-semibold text-gray-700">
                                                {col}
                                              </th>
                                            ))}
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {ex.table.rows.map((row, i) => (
                                            <tr key={i} className="border-t">
                                              {row.map((cell, j) => (
                                                <td key={j} className="px-4 py-3 text-gray-600">
                                                  {String(cell ?? "")}
                                                </td>
                                              ))}
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                )}

                                {ex.notes?.length && (
                                  <p className="report-caption bg-white p-3 rounded border-l-4 border-gray-300">
                                    {ex.notes.join(" ")}
                                  </p>
                                )}
                              </div>
                            </Card>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {cl.footnotes?.length && (
                    <div className="text-sm text-gray-500 border-t pt-4">
                      <span className="font-medium">References: </span>
                      {cl.footnotes.map((fid, i) => (
                        <span key={fid}>
                          <a href={`#fn-${footnoteIndex.get(fid)}`} className="text-primary hover:underline">
                            [{fnMark(fid)}]
                          </a>
                          {i < cl.footnotes!.length - 1 && ", "}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}

      {/* Scenarios */}
      {story.scenarios?.length && (
        <section id="scenarios" className="report-section">
          <h2 className="report-subtitle mb-6">Forecasts & Scenarios</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {story.scenarios.map((scenario, i) => (
              <Card key={i} className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="report-heading text-lg">{scenario.name}</h3>
                    <p className="report-caption">{scenario.horizon}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-gray-700">Assumptions</h4>
                    <ul className="space-y-1">
                      {scenario.assumptions.map((assumption, j) => (
                        <li key={j} className="report-caption text-xs flex items-start gap-1">
                          <span className="text-gray-400 mt-0.5">•</span>
                          {assumption}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-gray-700">Outcomes</h4>
                    <div className="space-y-2">
                      {scenario.outcomes.map((outcome, j) => (
                        <div key={j} className="flex justify-between items-center">
                          <span className="report-caption text-xs">{outcome.metric}</span>
                          <span className="font-semibold text-sm">
                            {outcome.value}{outcome.unit ? ` ${outcome.unit}` : ""}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Appendix */}
      <section id="appendix" className="report-section">
        <h2 className="report-subtitle mb-6">Appendix</h2>
        
        <div className="space-y-8">
          <Card className="p-6">
            <h3 className="report-heading mb-4">Sources</h3>
            <div className="space-y-3">
              {story.sources.map((source, i) => (
                <div key={source.id} className="pb-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-start gap-3">
                    <span className="report-caption font-medium text-primary">[{i + 1}]</span>
                    <div className="flex-1">
                      <p className="report-body font-medium">{source.title}</p>
                      {source.url && (
                        <a 
                          href={source.url} 
                          className="report-caption text-primary hover:underline break-all"
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          {source.url}
                        </a>
                      )}
                      {source.pages && (
                        <p className="report-caption">Pages: {source.pages}</p>
                      )}
                      {source.retrievedAt && (
                        <p className="report-caption">
                          Retrieved: {new Date(source.retrievedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {story.footnotes?.length && (
            <Card className="p-6">
              <h3 className="report-heading mb-4">Footnotes</h3>
              <div className="space-y-3">
                {story.footnotes.map((footnote, i) => (
                  <div key={footnote.id} id={`fn-${i + 1}`} className="flex items-start gap-3">
                    <span className="report-caption font-medium text-primary">[{i + 1}]</span>
                    <p className="report-body flex-1">{footnote.text}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </section>

    </article>
  );
}