import { Zap } from 'lucide-react';
import React from 'react';
import Title from './Title'; // Make sure the file name matches case-sensitive (Title vs title)

const Features = () => {
  const [isHover, setIsHover] = React.useState(false);

  return (
    <div id='features' className='flex flex-col items-center my-10 -mt-12'>
      
      <div className="flex items-center gap-2 text-sm text-green-600 bg-green-400/10 rounded-full px-6 py-1.5">
        <Zap width={14} />
        <span>SIMPLE PROCESS</span>
      </div>

      <Title 
        title='Built your resume' 
        description='our streamlined process helps you create a professional resume in minutes with intelligent AI-powered tools and features.' 
      />

      <div className="flex flex-col md:flex-row items-center xl:-mt-10 justify-center">
        <img 
          className="max-w-2xl w-full xl:-ml-32" 
          src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/group-image-1.png" 
          alt="Features graphic" 
        />
        
        <div 
          className="px-4 md:px-0" 
          onMouseEnter={() => setIsHover(true)} 
          onMouseLeave={() => setIsHover(false)}
        >
          {/* Card 1 */}
          <div className="flex items-center justify-center gap-6 max-w-md group cursor-pointer">
            <div className={`p-6 group-hover:bg-violet-100 border border-transparent group-hover:border-violet-300 flex gap-4 rounded-xl transition-colors ${isHover ? 'border-violet-300 bg-violet-100' : ''}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 stroke-violet-600">
                <path d="M3 3v18h18" />
                <path d="m19 9-5 5-4-4-3 3" />
              </svg>
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-700">Real-Time Analytics</h3>
                <p className="text-sm text-slate-600 max-w-xs">Get instant insights into your finances with live dashboards.</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex items-center justify-center gap-6 max-w-md group cursor-pointer mt-4">
            <div className="p-6 group-hover:bg-green-100 border border-transparent group-hover:border-green-300 flex gap-4 rounded-xl transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 stroke-green-600">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-700">Bank-Grade Security</h3>
                <p className="text-sm text-slate-600 max-w-xs">End-to-end encryption, 2FA, compliance with GDPR standards.</p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex items-center justify-center gap-6 max-w-md group cursor-pointer mt-4">
            <div className="p-6 group-hover:bg-orange-100 border border-transparent group-hover:border-orange-300 flex gap-4 rounded-xl transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6 stroke-orange-600">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-700">Customizable Reports</h3>
                <p className="text-sm text-slate-600 max-w-xs">Export professional, audit-ready financial reports for tax or internal review.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Features;