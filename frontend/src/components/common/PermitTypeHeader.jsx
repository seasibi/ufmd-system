import React from 'react';

const PermitTypeHeader = ({ permitType, mode = 'view', step = null }) => {
  const permitConfig = {
    ETCP: {
      title: 'TREE CUTTING PERMIT',
      shortCode: 'ETCP',
      description: 'Exemption to Tree Cutting Permit',
      color: 'emerald',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    TP: {
      title: 'TREE PRUNING PERMIT',
      shortCode: 'TP',
      description: 'Pruning Permit Application',
      color: 'teal',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
        </svg>
      )
    },
    RP: {
      title: 'TREE RETRIEVAL PERMIT',
      shortCode: 'RP',
      description: 'Retrieval Permit Application',
      color: 'green',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
      )
    }
  };

  const config = permitConfig[permitType] || permitConfig.ETCP;
  
  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-900',
      border: 'border-emerald-700',
      badge: 'bg-emerald-700'
    },
    teal: {
      bg: 'bg-teal-900',
      border: 'border-teal-700',
      badge: 'bg-teal-700'
    },
    green: {
      bg: 'bg-green-900',
      border: 'border-green-700',
      badge: 'bg-green-700'
    }
  };

  const colors = colorClasses[config.color];

  return (
    <div className={`${colors.bg} text-white p-6 border-b-4 ${colors.border} shadow-lg`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`${colors.badge} p-3 rounded-lg`}>
              {config.icon}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold tracking-wider">
                  {config.title}
                </h1>
                <span className={`${colors.badge} px-3 py-1 text-xs font-bold rounded uppercase tracking-widest`}>
                  {config.shortCode}
                </span>
              </div>
              <p className="text-emerald-100 text-sm font-medium">
                {config.description}
              </p>
            </div>
          </div>
          
          {mode && (
            <div className="flex items-center gap-4">
              {mode === 'create' && (
                <div className="bg-white/10 px-4 py-2 rounded border border-white/20">
                  <span className="text-xs uppercase tracking-widest font-bold">New Application</span>
                </div>
              )}
              {mode === 'edit' && (
                <div className="bg-amber-600 px-4 py-2 rounded border border-amber-500">
                  <span className="text-xs uppercase tracking-widest font-bold">Editing</span>
                </div>
              )}
              {step && (
                <div className="bg-white/20 px-4 py-2 rounded border border-white/30">
                  <span className="text-xs uppercase tracking-widest font-bold">
                    Step {step} of 2
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PermitTypeHeader;
