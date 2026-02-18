import Image from "next/image";
import aiavatar from "../../../public/images/user_placeholdeer.png";
import { FaCopy } from "react-icons/fa";
import { NEXT_APP_BASE_URL, UPLOAD_PATH_URL } from "@/libs/api/const";
import moment from "moment";
import { copyToClipboard, maskWallet } from "@/utils";
import Avatar from "../ui/common/Avtar";
import { FiEdit2 } from "react-icons/fi";
import { MdOutlineHandshake, MdDownload } from "react-icons/md";
import Link from "next/link";
import { FaRegCopy } from "react-icons/fa6";
import { url } from "inspector";
import ProfileChart from "./ProfileChart";
import { getRankDetails } from "@/utils";
import ProfileCard, { ProfileDownloadCardHandle } from "../ProfileCard";
import { useRef, useState } from "react";

type Leg = {
  _id: string;
  firstname: string;
  lastname: string;
  legId: string;
  amount: number;
  tokens: number;
};

type OtherLegsInfo = {
  legs: Leg;
  totalAmount: number;
  totalTokens: number;
};

type UserWallet = {
  mainbalance: number;
  mainbalanceamount: number;
  todayStakingReward: number;
  lastmonthstaking: number;
  stakingwallet: number;
  todayAffiliateReward: number;
  lastmonthaffiliate: number;
  affiliatewallet: number;
  communityusers: number;
  totalholding: number;
  alltimestaking: number;
  alltimeaffiliate: number;
};

type UserData = {
  data: {
    customerId?: string;
    firstName?: string;
    lastName?: string;
    emailAddress?: string;
    phoneNumber?: string;
    customerCode?: string;
    walletAddress?: string;
    dateOfBirth?: string;
    sponsorfirstname?: string;
    sponsorlastname?: string;
    leveleligibility?: number;
    directusers?: number;
    rank?: string;
    profileimage?: string;
    totalcommunitystaking?: number;
    powerLeg: Leg;
    otherLegsInfo: OtherLegsInfo;
    legs: Leg[];
  };
  userWallet: UserWallet;
  totalDownline?: number;
};
export const UserInfo = (props: UserData) => {
  const { data, totalDownline, userWallet } = props;

  const downloadCardRef = useRef<ProfileDownloadCardHandle>(null);

  const rankDetails = data?.rank ? getRankDetails(data.rank) : null;

  const handleDownload = async () => {

    // Wait for the next tick to ensure component is mounted
    await new Promise(resolve => requestAnimationFrame(resolve));

    try {
      if (downloadCardRef.current) {
        await downloadCardRef.current.downloadImage();
      }
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
    }
  };

  return (
    <div className="container mx-auto ">
      <div
        className="bg-no-repeat bg-cover bg-center min-h-[250px] relative"
        style={{ backgroundImage: "url(/images/profilebg.png)" }}
      >
        <div onClick={handleDownload} className=" cursor-pointer bg-white hover:bg-white/90 transition-all duration-200 rounded-lg px-3.5 py-2.5 flex items-center gap-2 text-white justify-center bio text-md text-center my-5 max-w-[320px] mx-auto absolute right-3 -top-1">
          <MdDownload
            size={24}
            className="text-[#0d3da6]"

          />
          {/* Profile Card */}
        </div>
      </div>
      <div className="row" style={{ padding: "20px" }}>
        <div className="col-12 w-full">
          <div className=" max-w-[600px] mx-auto relative  text-slate-200  -mt-30  overflow-x-hidden">
            <div className="userimg flex flex-col items-center text-center mb-4 relative">
              <Link
                href="/user/editprofile"
                className="bg-[#0d3da6] flex items-center justify-center rounded-full w-9 h-9 absolute top-[1%] left-[50%] translate-x-[100%] z-10"
              >
                <FiEdit2 className=" text-white cursor-pointer text-xl" />
              </Link>
              <div className=" mb-4 border-[6px] border-[#08155e] rounded-full w-[200px] h-[200px] mx-auto  overflow-hidden shadow-[1px_2px_32px_5px_rgba(0,0,0,0.2)] flex items-center justify-center">
                <Avatar image={`${UPLOAD_PATH_URL}${data?.profileimage}`} size={200} />
              </div>
              <h2 className="text-3xl font-normal mb-1">
                <strong>
                  {data?.firstName} {data?.lastName}
                </strong>
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-[#8289ae] text-md">
                  {data?.emailAddress}
                </span>
                {/* <span className="text-gray-200 text-sm"> | {data?.phoneNumber}</span> */}
              </div>
              {/* <div className="mt-2 text-gray-200 text-sm">D.O.B : <strong>{data?.dateOfBirth ? moment(data?.dateOfBirth).format('DD-MM-YYYY') : 'Not specified'}</strong></div> */}
            </div>

            {rankDetails && (
              <div className="rank w-[220px] flex items-center justify-end gap-x-5 max-w-[275px] mx-auto bg-[#2c3775] px-4 py-3 my-9 rounded-full relative">
                <div className="badgeicon absolute -top-9 left-0 w-[125px] h-[125px]  text-center">
                  <Image
                    src={rankDetails.image}
                    alt={rankDetails.name}
                    height={500}
                    width={500}
                  />
                </div>
                <div className="ranktext text-end text-[#D4E0EE] font-bold px-2">
                  {rankDetails.name}
                </div>
              </div>
            )}

            <div className=" rounded-full px-3 py-1.5 flex items-center gap-2 text-[#c4c7d9] justify-center bio text-md text-center my-5 max-w-[320px] mx-auto">
              <span>
                <MdOutlineHandshake size={26} />
              </span>
              Sponsor :
              <span className="font-semibold">
                {data?.sponsorfirstname} {data?.sponsorlastname}
              </span>
            </div>



            {/* {isDownloading && ( */}
            <div style={{ position: 'absolute', left: '-9999px' }}>
              <ProfileCard
                ref={downloadCardRef}
                userName={`${data?.firstName ?? ""} ${data?.lastName ?? ""}`.trim() || ""}
                rankDetails={rankDetails}
                email={data?.emailAddress ?? ""}
                profileImage={data?.profileimage ?? ""}
                userWallet={userWallet}
              />
            </div>
            {/* )} */}

            {/* <hr className="my-4 opacity-10" /> */}
            <div className="grid grid-cols-2 items-center gap-x-3.5 mb-16 mt-14 mx-auto">
              <div className="relative bg-[#0d3da6] px-3 py-5  flex items-center  border border-[#ffffff1a] rounded-lg ">
                <div className="wallethead min-w-[135px] absolute -top-0 left-1/2 -translate-1/2 sm:text-sm text-[12px] text-center font-bold  mr-1 bg-white py-1 px-2 rounded text-[#08155e]">
                  Wallet Address{" "}
                </div>
                <div className="text-white  overflow-hidden sm:text-md text-[14px] font-medium truncate mx-auto">
                  {" "}
                   {maskWallet(data?.walletAddress ?? '')}
                </div>
                <div className="bg-white p-2 rounded-full text-black absolute -bottom-[34px] left-1/2 -translate-1/2  cursor-pointer">
                  <FaRegCopy
                    size={18}
                    className=""
                    onClick={() => copyToClipboard(data?.walletAddress ?? "")}
                  />
                </div>
              </div>

              {/* <hr className="my-4 opacity-10" /> */}

              <div className="relative   ">
                <div className="copy-text flex items-center relative  border border-[#ffffff1a]  py-0 bg-[rgba(255, 255, 255, 0.05)]">
                  <div className="label min-w-[135px] sm:text-sm text-[12px] font-bold text-dark mb-1 text-center absolute -top-0 left-1/2 -translate-1/2 bg-white py-1 px-2 rounded text-[#08155e]">
                    Refer & Earn
                  </div>
                  <input
                    type="text"
                    className="bg-[#0d3da6] flex-1 px-3  py-5 rounded-lg sm:text-md text-[14px] truncate font-medium text-white w-full"
                    value={`${NEXT_APP_BASE_URL}/register/${data?.customerCode}`}
                    readOnly
                  />
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `${NEXT_APP_BASE_URL}/register/${data?.customerCode}`
                      )
                    }
                    className=" text-xl hover:text-black bg-white p-2 rounded-full text-black absolute -bottom-[34px] left-1/2 -translate-1/2  cursor-pointer"
                  >
                    <FaRegCopy className=" " size={18} />
                  </button>
                </div>
              </div>
            </div>

            <div className="bottom relative  text-white bg-[#152166] mt-[125px] px-[10px] py-4.5 border-b-2 border-[#313a6b] mx-auto  mb-0">
              <div className="grid grid-cols-3">
                <div className="text-center">
                  <h4 className="text-2xl text-[#aab9ff] mb-2">
                    <strong>{totalDownline}</strong>
                  </h4>
                  <div className="sm:leading-4.5 leading-4 sm:text-[14px] text-[12px] font-medium text-white">
                    Community
                  </div>
                  <div className="sm:leading-4.5 leading-4 sm:text-[14px] text-[12px] font-medium text-white">
                    {" "}
                    Users
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="text-2xl text-[#aab9ff] mb-2">
                    <strong>{data?.directusers ?? "0"}</strong>
                  </h4>
                  <div className="sm:leading-4.5 leading-4 sm:text-[14px] text-[12px] font-medium text-white">
                    Direct
                  </div>
                  <div className="sm:leading-4.5 leading-4 sm:text-[14px] text-[12px] font-medium text-white">
                    Users
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="text-2xl text-[#aab9ff] mb-2">
                    <strong>{data?.leveleligibility || 1}</strong>
                  </h4>
                  <div className="sm:leading-4.5 leading-4 sm:text-[14px] text-[12px] font-medium text-white">
                    Level
                  </div>
                  <div className="sm:leading-4.5 leading-4 sm:text-[14px] text-[12px] font-medium text-white">
                    Eligibility
                  </div>
                </div>
                <div className="text-center absolute -top-[1.6rem] left-1/2 -translate-1/2 w-[275px] bg-[#2f366c] rounded-t-[8px] pt-2 pb-1">
                  <div className="sm:leading-4.5 leading-4 sm:text-[14px] text-[12px] font-medium text-white">
                    Total Community Staking
                  </div>
                  <h4 className="text-lg text-[#aab9ff]">
                    <strong>
                      {data?.totalcommunitystaking?.toFixed(2) || 0} MTHT
                    </strong>
                  </h4>
                </div>
              </div>
            </div>

            <div className=" text-white py-8 px-4 flex flex-col items-center">
              {/* Chart area (you will replace this div with HighchartsReact component) */}
              {data.legs.length > 0 && (
                <div className="rounded-full flex items-center justify-center text-sm w-full">
                  <ProfileChart
                    data={data.legs}
                    powerLeg={{
                      tokens: data.powerLeg?.tokens || "0",
                      amount: data.powerLeg?.amount || "0",
                    }}
                    otherLegsInfo={{
                      tokens: data.otherLegsInfo?.totalTokens || "0",
                      amount: data.otherLegsInfo?.totalAmount || "0",
                    }}
                  />
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
