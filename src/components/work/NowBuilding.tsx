import React from 'react';
import { Container } from '@/components/ui/Container';
import { Realm } from '@/components/realm/Realm';
import { RealmMarker } from '@/components/realm/RealmMarker';
import { TextLink } from '@/components/ui/TextLink';
import { nowContent, nowItems } from '@/content/now';

export interface NowBuildingProps {
  id?: string;
  className?: string;
}

// "Currently building": a quiet list of work in progress, on plain Arrakis sand.
export function NowBuilding({ id = 'now', className }: NowBuildingProps) {
  if (nowItems.length === 0) return null;

  return (
    <Realm name="arrakis" id={id} className={className ?? 'py-section border-b border-line'}>
      <Container>
        <div className="pb-10 md:pb-14">
          <RealmMarker realm="arrakis" className="mb-4" />
          <h2 className="t-h2 text-ink">{nowContent.heading}</h2>
          <p className="t-body text-ink-2 mt-3">{nowContent.lead}</p>
        </div>

        <ul className="border-t border-line">
          {nowItems.map((item) => (
            <li
              key={item.id}
              data-now-item={item.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 md:py-10 border-b border-line"
            >
              <div className="md:col-span-5">
                <h3 className="t-h3 text-ink">{item.title}</h3>
                <p className="t-meta mt-2">
                  {item.kind} · {item.status}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="t-body text-ink-2 max-w-[62ch]">{item.summary}</p>
                {item.href && item.linkLabel && (
                  <TextLink href={item.href} className="t-small inline-flex items-center min-h-11 mt-2">
                    {item.linkLabel}
                  </TextLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Realm>
  );
}
