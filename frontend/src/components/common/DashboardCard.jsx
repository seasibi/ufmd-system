import React from 'react';

const DashboardCard = ({ 
  title, 
  value, 
  icon, 
  trend, 
  trendValue,
  color = 'emerald',
  onClick 
}) => {
  const colorClasses = {
    emerald: {
      bg: 'bg-white',
      iconBg: 'bg-emerald-100',
      icon: 'text-emerald-600',
      text: 'text-emerald-700',
      trend: 'text-emerald-600'
    },
    amber: {
      bg: 'bg-white',
      iconBg: 'bg-amber-100',
      icon: 'text-amber-600',
      text: 'text-amber-700',
      trend: 'text-amber-600'
    },
    red: {
      bg: 'bg-white',
      iconBg: 'bg-red-100',
      icon: 'text-red-600',
      text: 'text-red-700',
      trend: 'text-red-600'
    },
    slate: {
      bg: 'bg-white',
      iconBg: 'bg-slate-100',
      icon: 'text-slate-600',
      text: 'text-slate-700',
      trend: 'text-slate-600'
    }
  };

  const colors = colorClasses[color];

  return (
    <div 
      className={`${colors.bg} rounded-2xl shadow-md p-6 transition-all duration-300 ${onClick ? 'cursor-pointer hover:shadow-xl hover:-translate-y-2' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-600 uppercase tracking-tight mb-3">
            {title}
          </p>
          <h3 className={`text-5xl font-bold ${colors.text} mb-3`}>
            {value}
          </h3>
          {trend && trendValue && (
            <div className={`flex items-center gap-2 ${colors.trend} text-sm font-semibold`}>
              {trend === 'up' ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              )}
              <span className="uppercase tracking-wide">{trendValue}</span>
            </div>
          )}
        </div>
        {icon && (
          <div className={`${colors.iconBg} ${colors.icon} p-5 rounded-full`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCard;
