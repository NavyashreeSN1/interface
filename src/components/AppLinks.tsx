import React from 'react';
import { APP_LINKS } from '../constants';
import ExternalLinkIcon from './icons/ExternalLinkIcon';

const AppLinks: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {APP_LINKS.map((app, index) => (
        <div
          key={index}
          className="bg-slate-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 ease-in-out group"
        >
          <div className="p-6 flex flex-col h-full">
            <h3 className="text-xl font-bold text-white mb-2">{app.name}</h3>
            <p className="text-slate-400 flex-grow mb-4">{app.description}</p>
            <button
              onClick={() => window.open(app.url, '_blank')}
              className="mt-auto inline-flex items-center justify-center px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-md transition duration-300 ease-in-out group-hover:bg-cyan-500"
            >
              Launch App
              <ExternalLinkIcon className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AppLinks;
