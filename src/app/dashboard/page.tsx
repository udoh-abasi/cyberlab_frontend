"use client";

import Image from "next/image";
import Link from "next/link";
import { CiSearch } from "react-icons/ci";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoChatboxEllipsesOutline, IoWalletOutline } from "react-icons/io5";
import { MdOutlineDashboard, MdOutlineLocalActivity } from "react-icons/md";
import { TbInvoice } from "react-icons/tb";
import BarChart from "./myChart";

const Dashboard = () => {
  return (
    <main className="bg-[#f3f3f5] min-h-dvh">
      <nav>
        <ul className="font-bold flex items-center justify-between bg-white p-4  shadow-[0px_5px_15px_rgba(0,0,0,0.15)] rounded">
          <Link href={`/`}>
            <Image
              src="/Logo.png"
              alt="A kitchen"
              width={473}
              height={446}
              className="w-[50px] h-[50px]"
            />
          </Link>
          <div className="flex gap-2 items-center justify-end">
            <li>
              <CiSearch className="text-[24px]" />
            </li>

            <li>
              <IoIosNotificationsOutline className="text-[24px]" />
            </li>

            <li className="flex justify-center items-center gap-1">
              <Image
                src="/Profile picture.png"
                alt="A kitchen"
                width={473}
                height={446}
                className="w-[30px] h-[30px] rounded-full"
              />

              <p className="text-[15px]">Tom Keen</p>
            </li>
          </div>
        </ul>
      </nav>

      <div className="min-[870px]:grid grid-cols-[1fr_7fr_2fr] grid-rows-1 min-h-[90dvh]">
        <nav className="hidden min-[870px]:block bg-white p-4 shadow-[0px_5px_15px_rgba(0,0,0,0.15)]">
          <ul className="flex flex-col gap-6 font-bold">
            <li>
              <button
                type="button"
                className="flex gap-2 justify-center items-center font-bold text-white bg-[#1f41ad] px-4 py-2 rounded-xl cursor-pointer"
              >
                <MdOutlineDashboard />
                <span>Dashboard</span>
              </button>
            </li>

            <li>
              <button
                type="button"
                className="flex gap-2 justify-center items-center px-4 pb-2 cursor-pointer"
              >
                <IoWalletOutline />
                <span>My Wallet</span>
              </button>
            </li>

            <li>
              <button
                type="button"
                className="flex gap-2 justify-center items-center px-4 pb-2 cursor-pointer"
              >
                <MdOutlineLocalActivity />
                <span>Activity</span>
              </button>
            </li>

            <li>
              <button
                type="button"
                className="flex gap-2 justify-center items-center px-4 pb-2 cursor-pointer"
              >
                <TbInvoice />
                <span>Invoices</span>
              </button>
            </li>

            <li>
              <button
                type="button"
                className="flex gap-2 justify-center items-center px-4 pb-2 cursor-pointer"
              >
                <IoChatboxEllipsesOutline />
                <span>Inbox</span>
              </button>
            </li>
          </ul>
        </nav>

        <div>
          <section className="p-4 min-[560px]:p-0 bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.15)] rounded m-4 min-[560px]:shadow-none min-[560px]:bg-[#f3f3f5] min-[560px]:grid grid-cols-[1fr_2fr] gap-2">
            <p className="font-bold flex flex-col gap-2 min-[560px]:gap-1 text-xl min-[560px]:text-base mb-2 min-[560px]:mb-0 min-[560px]:shadow-[0px_5px_15px_rgba(0,0,0,0.15)] min-[560px]:bg-white min-[560px]:p-4 min-[560px]:rounded">
              <span>Balance</span>{" "}
              <span className="text-[#1f41ad]">$592.23</span>
            </p>

            <div className="flex justify-between items-center min-[560px]:grid grid-cols-2 gap-2">
              <p className="flex flex-col font-bold gap-1 min-[560px]:shadow-[0px_5px_15px_rgba(0,0,0,0.15)] min-[560px]:bg-white min-[560px]:p-4 min-[560px]:rounded">
                <span>Income</span>{" "}
                <span className="text-green-700">$149.51</span>
              </p>

              <p className="flex flex-col font-bold gap-1 min-[560px]:shadow-[0px_5px_15px_rgba(0,0,0,0.15)] min-[560px]:bg-white min-[560px]:p-4 min-[560px]:rounded">
                <span>Expenses</span>{" "}
                <span className="text-red-600">$198.56</span>
              </p>
            </div>
          </section>

          <section className="p-4 w-full max-w-[600px] mx-auto my-0 min-[870px]:hidden">
            <Image src="/card.png" alt="A kitchen" width={899} height={561} />
          </section>

          <section className="p-4 min-[870px]:hidden">
            <h4 className="font-bold text-lg mb-2">Quick Actions</h4>

            <div className="grid grid-cols-2 grid-rows-2 gap-4 text-sm">
              <p className="flex justify-center items-center flex-col gap-1 font-bold py-6 bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.15)] rounded">
                <Image src="/Send.png" alt="Receive" width={32} height={32} />
                <span>Receive</span>
              </p>

              <p className="flex justify-center items-center flex-col gap-1 font-bold py-6 bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.15)] rounded">
                <Image
                  src="/Recieve.png"
                  alt="Receive"
                  width={32}
                  height={32}
                />
                <span>Send</span>
              </p>

              <p className="flex justify-center items-center flex-col gap-1 font-bold py-6 bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.15)] rounded">
                <Image
                  src="/Invoice.png"
                  alt="Receive"
                  width={32}
                  height={32}
                />
                <span>Invoicing</span>
              </p>

              <p className="flex justify-center items-center flex-col gap-1 font-bold py-6 bg-white shadow-[0px_5px_15px_rgba(0,0,0,0.15)] rounded">
                <Image src="/More.png" alt="Receive" width={32} height={32} />
                <span>More</span>
              </p>
            </div>
          </section>

          <section>
            <BarChart />
          </section>

          <section className="p-4">
            <h4 className="font-bold text-lg my-2">Recent Transactions</h4>

            <div className="p-2 text-sm bg-white shadow-[0px_5px_15px_rgba(0,,0,0.15)] rounded ">
              <div className="items-start justify-between border-b-1 border-b-[#c9bcbc] pb-2 mb-4 font-bold bg-gray-300 text-base rounded p-1 hidden min-[870px]:flex">
                <p>Business Name</p>
                <p>Date</p>
                <p>Amount</p>
                <p>Status</p>
              </div>

              <div className="flex items-start justify-between border-b-1 border-b-[#c9bcbc] pb-2 mb-4">
                <p className="flex flex-col">
                  <span className="font-bold">Electricity bill</span>
                  <span className="text-xs min-[870]:hidden">
                    July 18, 2025
                  </span>

                  <span className="text-xs min-[870]:block hidden">
                    Payment
                  </span>
                </p>

                <p className="flex-col hidden min-[870]:flex">
                  <span>July 18, 2025</span>
                </p>

                <p className="font-bold text-red-600">-$10.59</p>

                <p className="bg-amber-300 font-bold text-orange-400 flex justify-center items-center py-1 px-2 text-[10px] rounded-2xl">
                  Pending
                </p>
              </div>

              <div className="flex items-center justify-between border-b-1 border-b-[#c9bcbc] pb-2 mb-4">
                <p className="flex flex-col">
                  <span className="font-bold">Gym Payment</span>
                  <span className="text-xs min-[870]:hidden">
                    July 18, 2025
                  </span>

                  <span className="text-xs min-[870]:block hidden">
                    Payment
                  </span>
                </p>

                <p className="flex-col hidden min-[870]:flex">
                  <span>July 18, 2025</span>
                </p>

                <p className="font-bold text-red-600">-$21.23</p>

                <p className="bg-green-500 font-bold text-green-800 flex justify-center items-center py-1 px-2 text-[10px] rounded-2xl">
                  Success
                </p>
              </div>

              <div className="flex items-center justify-between border-b-1 border-b-[#c9bcbc] pb-2 mb-4">
                <p className="flex flex-col">
                  <span className="font-bold">Facebook Ads</span>
                  <span className="text-xs min-[870]:hidden">
                    July 18, 2025
                  </span>

                  <span className="text-xs min-[870]:block hidden">
                    Deposit
                  </span>
                </p>

                <p className="flex-col hidden min-[870]:flex">
                  <span>July 18, 2025</span>
                </p>

                <p className="font-bold text-green-600">+$98.19</p>

                <p className="bg-red-300 font-bold text-red-700 flex justify-center items-center py-1 px-2 text-[10px] rounded-2xl min-w-[55px]">
                  Fail
                </p>
              </div>

              <div className="flex items-center justify-between pb-2">
                <p className="flex flex-col">
                  <span className="font-bold">Groceries</span>
                  <span className="text-xs">Payment</span>
                </p>

                <p className="flex-col hidden min-[870]:flex">
                  <span>July 18, 2025</span>
                </p>

                <p className="font-bold text-red-600">-$67.43</p>

                <p className="bg-amber-300 font-bold text-orange-400 flex justify-center items-center py-1 px-2 text-[10px] rounded-2xl">
                  Pending
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="hidden min-[870px]:flex flex-col gap-[200px]">
          <section className="p-4 w-full max-w-[600px] mx-auto my-0">
            <Image src="/card.png" alt="A kitchen" width={899} height={561} />
          </section>

          <section className="p-4">
            <h4 className="font-bold text-lg mb-2">Quick Actions</h4>

            <div className="text-base">
              <button
                type="button"
                className="flex items-center gap-2 font-bold py-4 cursor-pointer"
              >
                <Image src="/Send.png" alt="Receive" width={32} height={32} />
                <span>Receive</span>
              </button>

              <button
                type="button"
                className="flex items-center gap-2 font-bold py-4 cursor-pointer"
              >
                <Image
                  src="/Recieve.png"
                  alt="Receive"
                  width={32}
                  height={32}
                />
                <span>Send</span>
              </button>

              <button
                type="button"
                className="flex items-center gap-2 font-bold py-4 cursor-pointer"
              >
                <Image
                  src="/Invoice.png"
                  alt="Receive"
                  width={32}
                  height={32}
                />
                <span>Invoicing</span>
              </button>

              <button
                type="button"
                className="flex items-center gap-2 font-bold py-4 cursor-pointer"
              >
                <Image src="/More.png" alt="Receive" width={32} height={32} />
                <span>More</span>
              </button>
            </div>
          </section>
        </div>
      </div>

      <nav className="min-[870px]:hidden">
        <ul className="text-[11px] min-[430px]:text-sm flex items-center justify-between bg-white p-4  shadow-[0px_5px_15px_rgba(0,0,0,0.15)] rounded">
          <li>
            <button
              type="button"
              className="flex flex-col justify-center items-center font-bold text-blue-900 cursor-pointer"
            >
              <MdOutlineDashboard />
              <span>Dashboard</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              className="flex flex-col justify-center items-center cursor-pointer"
            >
              <IoWalletOutline />
              <span>My Wallet</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              className="flex flex-col justify-center items-center cursor-pointer"
            >
              <MdOutlineLocalActivity />
              <span>Activity</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              className="flex flex-col justify-center items-center cursor-pointer"
            >
              <TbInvoice />
              <span>Invoices</span>
            </button>
          </li>

          <li>
            <button
              type="button"
              className="flex flex-col justify-center items-center cursor-pointer"
            >
              <IoChatboxEllipsesOutline />
              <span>Inbox</span>
            </button>
          </li>
        </ul>
      </nav>
    </main>
  );
};

export default Dashboard;
