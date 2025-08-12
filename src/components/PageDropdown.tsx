import { useState } from 'react';

interface PageItem {
  id: string;
  name: string;
  checked: boolean;
}

interface PageSelectorProps {
  onDone?: (selectedPages: PageItem[]) => void;
  className?: string;
}

export function PageSelector({ onDone, className }: PageSelectorProps) {
  const [pages, setPages] = useState<PageItem[]>([
    { id: 'all', name: 'All pages', checked: false },
    { id: 'page1', name: 'Page 1', checked: false },
    { id: 'page2', name: 'Page 2', checked: false },
    { id: 'page3', name: 'Page 3', checked: false },
    { id: 'page4', name: 'Page 4', checked: false },
  ]);

  const handleCheckboxChange = (id: string) => {
    setPages(prevPages => {
      const newPages = prevPages.map(page => {
        if (page.id === id) {
          return { ...page, checked: !page.checked };
        }
        if (id === 'all') {
          // If "All pages" is checked/unchecked, toggle all pages
          return { ...page, checked: !prevPages.find(p => p.id === 'all')?.checked };
        }
        return page;
      });

      // If all individual pages are checked, check "All pages"
      const individualPages = newPages.filter(p => p.id !== 'all');
      const allIndividualChecked = individualPages.every(p => p.checked);
      const allPagesIndex = newPages.findIndex(p => p.id === 'all');
      if (allPagesIndex !== -1) {
        newPages[allPagesIndex].checked = allIndividualChecked;
      }

      return newPages;
    });
  };

  const handleDone = () => {
    const selectedPages = pages.filter(page => page.checked);
    onDone?.(selectedPages);
  };

  // Simple desktop icon component
  const DesktopIcon = ({ isChecked }: { isChecked: boolean }) => {
    return (
      <div className={`w-[25px] h-[25px] flex items-center justify-center rounded-[6px] border border-[#CDCDCD] cursor-pointer transition-all duration-200 hover:bg-gray-100 ${
        isChecked ? 'bg-blue-500 border-blue-500 hover:bg-blue-600' : 'bg-white hover:bg-gray-50'
      }`}>
        {isChecked && (
          <svg
            className="w-4 h-4 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </div>
    );
  };

  return (
    <div className={`bg-white rounded-md w-[370px] border border-[#EEEEEE] font-montserrat ${className || ''}`} style={{boxShadow: '0px 0px 4px rgba(20, 20, 20, 0.1), 0px 8px 15px rgba(20, 20, 20, 0.12)'}}>
      {/* Header */}
      <div 
        className="flex justify-between items-center px-[22px] py-2 h-[42px] cursor-pointer bg-white hover:bg-gray-50 transition-colors duration-200"
        onClick={() => handleCheckboxChange('all')}
      >
        <span className="text-sm text-[#1F2128] font-normal leading-[130%] font-montserrat">All pages</span>
        <DesktopIcon isChecked={pages[0]?.checked || false} />
      </div>

      {/* First divider */}
      <div className="mx-[15px] h-px bg-[#CDCDCD] opacity-70"></div>

      {/* Pages list */}
      <div>
        {pages.slice(1).map((page) => (
          <div 
            key={page.id}
            className="flex justify-between items-center px-[22px] py-2 h-[42px] cursor-pointer bg-white hover:bg-gray-50 transition-colors duration-200"
            onClick={() => handleCheckboxChange(page.id)}
          >
            <span className="text-sm text-[#1F2128] font-normal leading-[130%] font-montserrat">{page.name}</span>
            <DesktopIcon isChecked={page.checked} />
          </div>
        ))}
      </div>

      {/* Bottom divider */}
      <div className="mx-[15px] h-px bg-[#CDCDCD] opacity-70"></div>

      {/* Done button */}
    <button
      className="w-[340px] h-10 bg-[#FFCE22] rounded border-none outline-none focus:outline-none cursor-pointer text-sm text-[#1F2128] font-montserrat mx-[15px] my-[10px] hover:bg-[#FFD84D] transition-colors duration-200 active:translate-y-[0.5px]"
      onClick={handleDone}
    >
      Done
    </button>
    </div>
  );
}

export default PageSelector;
