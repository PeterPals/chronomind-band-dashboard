import { useRef } from 'react';
import { dashboardHref } from '../data/dashboardTools';
import WorkspaceTutorial from './WorkspaceTutorial';

export default function DashboardWorkspace({ tab, tool, stats, headingRef, children }) {
  const Icon = tool?.icon ?? tab.icon;
  const toolsRef = useRef(null);
  const toolList = (
    <ul ref={toolsRef} className="workspace-tools" aria-label={`Công cụ ${tab.label}`}>
      {tab.tools.map(({ id, label, icon: ToolIcon, summary }) => (
        <li key={id} className="workspace-tool" data-tutorial-tool={id}>
          <a className="workspace-tool-link" href={dashboardHref(tab.id, id)}>
            <span className="tool-icon shrink-0"><ToolIcon size={22} aria-hidden="true" /></span>
            <span>
              <strong>{label}</strong>
              <span className="workspace-tool-summary">{summary}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="dashboard-workspace" data-color={tab.color}>
      {tool ? (
        <>
          <a className="workspace-link" href={dashboardHref(tab.id)}>Về tổng quan {tab.label}</a>
          <div className="workspace-detail-heading">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <span className="tool-icon shrink-0"><Icon aria-hidden="true" size={24} /></span>
              <h2 ref={headingRef} tabIndex={-1} className="text-xl sm:text-3xl font-extrabold tracking-tight">
                {tool.label}
              </h2>
            </div>
          </div>
          {children}
        </>
      ) : (
        <>
          <div className="workspace-hero">
            <div className="workspace-hero-copy">
              <h2 ref={headingRef} tabIndex={-1}>{tab.label}</h2>
              <p>{tab.description}</p>
            </div>
            <Icon className="workspace-hero-icon" aria-hidden="true" strokeWidth={1.35} />
          </div>
          <dl className="workspace-stats" style={{ '--stat-count': stats.length }}>
            {stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="workspace-tools-heading">
            <h3 className="font-bold">Công cụ</h3>
            <WorkspaceTutorial tab={tab} headingRef={headingRef} toolsRef={toolsRef} />
          </div>
          {toolList}
          {children}
        </>
      )}
    </div>
  );
}
