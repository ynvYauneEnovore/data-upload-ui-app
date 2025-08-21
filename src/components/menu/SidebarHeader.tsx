const SidebarHeader = () => {
  return (
    <div
      className="sidebar-header hidden lg:flex items-center relative justify-between px-3 lg:px-6 shrink-0"
      id="sidebar_header"
    >
      <a className="dark:hidden" href="/home">
        <img
          className="default-logo min-h-[30px] max-w-[120px] mt-7"
          src="/public/media/all/logo_blank_mi_taxi.png"
          alt="Logo"
        />
        <img
          className="small-logo min-h-[22px] max-w-[43px]"
          src="/public/media/all/logo_blank_mi_taxi.png"
          alt="Small Logo"
        />
      </a>
      <a className="hidden dark:block" href="/">
        <img
          className="default-logo min-h-[22px] max-w-[120px]"
          src="/public/media/all/logo_blank_mi_taxi.png"
          alt="Dark Logo"
        />
        <img
          className="small-logo min-h-[22px] max-w-[43px]"
          src="/media/app/log-small-dark.png"
          alt="Small Dark Logo"
        />
      </a>
      <button
        className="btn btn-icon btn-icon-md size-[30px] rounded-lg border border-gray-200 dark:border-gray-300 bg-light text-blue-800 hover:text-gray-700 toggle absolute left-full top-2/4 -translate-x-2/4 -translate-y-2/4"
        data-toggle="body"
        data-toggle-class="sidebar-collapse"
        id="sidebar_toggle"
      >
        <i className="ki-filled ki-black-left-line toggle-active:rotate-180 transition-all duration-300"></i>
      </button>
    </div>
  );
};

export default SidebarHeader;
