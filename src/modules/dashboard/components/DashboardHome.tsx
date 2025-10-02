import React, { useRef } from "react";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";

export default function DashboardHome() {
  const toast = useRef(null);

  const showSuccess = () => {
    toast.current.show({
      severity: "success",
      summary: "Success",
      detail: "Message Content",
    });
  };

  return (
    <main className="grow content pt-5" id="content" role="content">
      <div className="container-fixed" id="content_container"></div>

      <div className="container-fixed">
        <div className="flex flex-wrap items-center lg:items-end justify-between gap-5 pb-7.5">
          <div className="flex flex-col justify-center gap-2">
            <h1 className="text-xl font-medium leading-none text-gray-900">
              Dashboard
            </h1>
            <div className="flex items-center gap-2 text-sm font-normal text-gray-700">
              Central Hub for Personal Customization
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              className="btn btn-sm btn-light"
              href="html/demo1/public-profile/profiles/default.html"
            >
              View Profile
            </a>
          </div>
        </div>
      </div>

      <Toast ref={toast} />
      <Button label="Success" severity="success" onClick={showSuccess} />

      <div className="container-fixed">
        <div className="grid gap-5 lg:gap-7.5">
          <div className="grid lg:grid-cols-3 gap-y-5 lg:gap-7.5 items-stretch">
            <div className="lg:col-span-1">
              <div className="grid grid-cols-2 gap-5 lg:gap-7.5 h-full items-stretch">
                {/* <style>
           .channel-stats-bg {
		background-image: url('media/images/2600x1600/bg-3.png');
	}
	.dark .channel-stats-bg {
		background-image: url('media/images/2600x1600/bg-3-dark.png');
	}
          </style> */}
                <div className="card flex-col justify-between gap-6 h-full bg-white border border-neutral-200 dark:border-neutral-800 shadow-sm bg-cover bg-[right_top_-1.7rem] bg-no-repeat channel-stats-bg">
                  <img
                    alt=""
                    className="w-7 mt-4 ms-5"
                    src="media/brand-logos/linkedin-2.svg"
                  />
                  <div className="flex flex-col gap-1 pb-4 px-5">
                    <span className="text-3xl font-semibold text-gray-900">
                      9.3k
                    </span>
                    <span className="text-2sm font-normal text-gray-700">
                      Amazing mates
                    </span>
                  </div>
                </div>
                <div className="card flex-col justify-between gap-6 h-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm bg-cover bg-[right_top_-1.7rem] bg-no-repeat channel-stats-bg">
                  <img
                    alt=""
                    className="w-7 mt-4 ms-5"
                    src="media/brand-logos/youtube-2.svg"
                  />
                  <div className="flex flex-col gap-1 pb-4 px-5">
                    <span className="text-3xl font-semibold text-gray-900">
                      24k
                    </span>
                    <span className="text-2sm font-normal text-gray-700">
                      Lessons Views
                    </span>
                  </div>
                </div>
                <div className="card flex-col justify-between gap-6 h-full bg-cover bg-[right_top_-1.7rem] bg-no-repeat channel-stats-bg">
                  <img
                    alt=""
                    className="w-7 mt-4 ms-5"
                    src="media/brand-logos/instagram-03.svg"
                  />
                  <div className="flex flex-col gap-1 pb-4 px-5">
                    <span className="text-3xl font-semibold text-gray-900">
                      608
                    </span>
                    <span className="text-2sm font-normal text-gray-700">
                      New subscribers
                    </span>
                  </div>
                </div>
                <div className="card flex-col justify-between gap-6 h-full bg-cover bg-[right_top_-1.7rem] bg-no-repeat channel-stats-bg">
                  <img
                    alt=""
                    className="dark:hidden w-7 mt-4 ms-5"
                    src="media/brand-logos/tiktok.svg"
                  />
                  <img
                    alt=""
                    className="light:hidden w-7 mt-4 ms-5"
                    src="media/brand-logos/tiktok-dark.svg"
                  />
                  <div className="flex flex-col gap-1 pb-4 px-5">
                    <span className="text-3xl font-semibold text-gray-900">
                      2.5k
                    </span>
                    <span className="text-2sm font-normal text-gray-700">
                      Stream audience
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2">
              {/* <style>
          .entry-callout-bg {
		background-image: url('media/images/2600x1600/2.png');
	}
	.dark .entry-callout-bg {
		background-image: url('media/images/2600x1600/2-dark.png');
	}
         </style> */}
              <div className="card h-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
                <div className="card-body p-10 bg-[length:80%] [background-position:175%_25%] bg-no-repeat entry-callout-bg">
                  <div className="flex flex-col justify-center gap-4">
                    <div className="flex -space-x-2">
                      <div className="flex">
                        <img
                          className="hover:z-5 relative shrink-0 rounded-full ring-1 ring-light-light size-10"
                          src="media/avatars/300-4.png"
                        />
                      </div>
                      <div className="flex">
                        <img
                          className="hover:z-5 relative shrink-0 rounded-full ring-1 ring-light-light size-10"
                          src="media/avatars/300-1.png"
                        />
                      </div>
                      <div className="flex">
                        <img
                          className="hover:z-5 relative shrink-0 rounded-full ring-1 ring-light-light size-10"
                          src="media/avatars/300-2.png"
                        />
                      </div>
                      <div className="flex">
                        <span className="hover:z-5 relative inline-flex items-center justify-center shrink-0 rounded-full ring-1 font-semibold leading-none text-3xs size-10 text-success-inverse text-xs ring-success-light bg-success">
                          S
                        </span>
                      </div>
                    </div>
                    <h2 className="text-1.5xl font-semibold text-gray-900">
                      Connect Today & Join
                      <br />
                      the
                      <a className="link" href="#">
                        KeenThemes Network
                      </a>
                    </h2>
                    <p className="text-sm font-normal text-gray-700 leading-5.5">
                      Enhance your projects with premium themes and
                      <br />
                      templates. Join the KeenThemes community today
                      <br />
                      for top-quality designs and resources.
                    </p>
                  </div>
                </div>
                <div className="card-footer justify-center">
                  <a
                    className="btn btn-link"
                    href="html/demo1/account/home/get-started.html"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 lg:gap-7.5 items-stretch">
            <div className="lg:col-span-1">
              <div className="card h-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm">
                <div className="card-header">
                  <h3 className="card-title">Highlights</h3>
                  <div className="menu" data-menu="true">
                    <div
                      className="menu-item"
                      data-menu-item-offset="0, 10px"
                      data-menu-item-placement="bottom-end"
                      data-menu-item-toggle="dropdown"
                      data-menu-item-trigger="click|lg:click"
                    >
                      <button className="menu-toggle btn btn-sm btn-icon btn-light btn-clear">
                        <i className="ki-filled ki-dots-vertical"></i>
                      </button>
                      <div
                        className="menu-dropdown menu-default w-full max-w-[200px]"
                        data-menu-dismiss="true"
                      >
                        <div className="menu-item">
                          <a
                            className="menu-link"
                            href="html/demo1/account/activity.html"
                          >
                            <span className="menu-icon">
                              <i className="ki-filled ki-cloud-change"></i>
                            </span>
                            <span className="menu-title">Activity</span>
                          </a>
                        </div>
                        <div className="menu-item">
                          <a
                            className="menu-link"
                            data-modal-toggle="#share_profile_modal"
                            href="#"
                          >
                            <span className="menu-icon">
                              <i className="ki-filled ki-share"></i>
                            </span>
                            <span className="menu-title">Share</span>
                          </a>
                        </div>
                        <div
                          className="menu-item"
                          data-menu-item-offset="-15px, 0"
                          data-menu-item-placement="right-start"
                          data-menu-item-toggle="dropdown"
                          data-menu-item-trigger="click|lg:hover"
                        >
                          <div className="menu-link">
                            <span className="menu-icon">
                              <i className="ki-filled ki-notification-status"></i>
                            </span>
                            <span className="menu-title">Notifications</span>
                            <span className="menu-arrow">
                              <i className="ki-filled ki-right text-3xs"></i>
                            </span>
                          </div>
                          <div className="menu-dropdown menu-default w-full max-w-[175px]">
                            <div className="menu-item">
                              <a
                                className="menu-link"
                                href="html/demo1/account/home/settings-sidebar.html"
                              >
                                <span className="menu-icon">
                                  <i className="ki-filled ki-sms"></i>
                                </span>
                                <span className="menu-title">Email</span>
                              </a>
                            </div>
                            <div className="menu-item">
                              <a
                                className="menu-link"
                                href="html/demo1/account/home/settings-sidebar.html"
                              >
                                <span className="menu-icon">
                                  <i className="ki-filled ki-message-notify"></i>
                                </span>
                                <span className="menu-title">SMS</span>
                              </a>
                            </div>
                            <div className="menu-item">
                              <a
                                className="menu-link"
                                href="html/demo1/account/home/settings-sidebar.html"
                              >
                                <span className="menu-icon">
                                  <i className="ki-filled ki-notification-status"></i>
                                </span>
                                <span className="menu-title">Push</span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="menu-item">
                          <a
                            className="menu-link"
                            data-modal-toggle="#report_user_modal"
                            href="#"
                          >
                            <span className="menu-icon">
                              <i className="ki-filled ki-dislike"></i>
                            </span>
                            <span className="menu-title">Report</span>
                          </a>
                        </div>
                        <div className="menu-separator"></div>
                        <div className="menu-item">
                          <a
                            className="menu-link"
                            href="html/demo1/account/home/settings-enterprise.html"
                          >
                            <span className="menu-icon">
                              <i className="ki-filled ki-setting-3"></i>
                            </span>
                            <span className="menu-title">Settings</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-body flex flex-col gap-4 p-5 lg:p-7.5 lg:pt-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-normal text-gray-700">
                      All time sales
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl font-semibold text-gray-900">
                        $295.7k
                      </span>
                      <span className="badge badge-outline badge-success badge-sm">
                        +2.7%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 mb-1.5">
                    <div className="bg-success h-2 w-full max-w-[60%] rounded-sm"></div>
                    <div className="bg-brand h-2 w-full max-w-[25%] rounded-sm"></div>
                    <div className="bg-info h-2 w-full max-w-[15%] rounded-sm"></div>
                  </div>
                  <div className="flex items-center flex-wrap gap-4 mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className="badge badge-dot size-2 badge-success"></span>
                      <span className="text-sm font-normal text-gray-800">
                        Metronic
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="badge badge-dot size-2 badge-danger"></span>
                      <span className="text-sm font-normal text-gray-800">
                        Bundle
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="badge badge-dot size-2 badge-info"></span>
                      <span className="text-sm font-normal text-gray-800">
                        MetronicNest
                      </span>
                    </div>
                  </div>
                  <div className="border-b border-gray-300"></div>
                  <div className="grid gap-3">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-1.5">
                        <i className="ki-filled ki-shop text-base text-gray-500"></i>
                        <span className="text-sm font-normal text-gray-900">
                          Online Store
                        </span>
                      </div>
                      <div className="flex items-center text-sm font-medium text-gray-800 gap-6">
                        <span className="lg:text-right">$172k</span>
                        <span className="lg:text-right">
                          <i className="ki-filled ki-arrow-up text-success"></i>
                          3.9%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-1.5">
                        <i className="ki-filled ki-facebook text-base text-gray-500"></i>
                        <span className="text-sm font-normal text-gray-900">
                          Facebook
                        </span>
                      </div>
                      <div className="flex items-center text-sm font-medium text-gray-800 gap-6">
                        <span className="lg:text-right">$85k</span>
                        <span className="lg:text-right">
                          <i className="ki-filled ki-arrow-down text-danger"></i>
                          0.7%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-1.5">
                        <i className="ki-filled ki-instagram text-base text-gray-500"></i>
                        <span className="text-sm font-normal text-gray-900">
                          Instagram
                        </span>
                      </div>
                      <div className="flex items-center text-sm font-medium text-gray-800 gap-6">
                        <span className="lg:text-right">$36k</span>
                        <span className="lg:text-right">
                          <i className="ki-filled ki-arrow-up text-success"></i>
                          8.2%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
