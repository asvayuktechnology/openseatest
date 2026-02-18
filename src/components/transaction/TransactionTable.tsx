import React, { useEffect, forwardRef, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import Loader from "../ui/common/Loader";
import Button from "../ui/common/input/Button";
import { BlankRow } from "../ui/common/table/ListTable";
import { IoArrowDownOutline, IoArrowUpOutline, IoEye } from "react-icons/io5";
import { useFetchAllTransaction } from "@/services/TransactionService";
import { dateTimeFormat } from "@/utils";
import SearchInput from "../ui/common/input/SearchInput";
import { CustomerTransaction } from "@/types/transaction";
import Tabs from "../tabs/Tabs";
import { mthtImage } from "@/config/constants";
import Image from "next/image";

const ListCard = ({
  data,
  index,
  type,
}: {
  data: CustomerTransaction;
  index: number;
  type: number;
}) => {
  const [showDetails, setShowDetails] = useState(false);

  const handleClick = () => {
    if (type === 6) {
      setShowDetails(!showDetails);
    }
  };
  return (
    <>
      <div
        className="w-full flex items-center  justify-between  cursor-pointer border border-white/10 rounded-md mb-2 bg-white/5 text-white px-4 py-2"
        onClick={handleClick}
      >
        <div className="flex items-center gap-4">
          {/* <span className='text-xs turnicate'>{index + 1}</span> */}
          <Image
            src={mthtImage ? mthtImage : "/images/coinicon.png"}
            alt={`Image`}
            width={30}
            height={30}
            className="rounded-full"
          />
          <div className="flex flex-col gap-[6px]">
            <span className="text-xs overflow-hidden truncate  text-ellipsis">
              {data?._id}
            </span>
            <span className="text-[10px] turnicate">
              {dateTimeFormat(data?.createdAt)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs overflow-hidden truncate flex items-center gap-2">
            <span
              className={` flex items-center gap-1 px-1 py-0.5 rounded-sm font-bold text-[14px] ${data.transactiontype === "credit" || data.transactiontype === "deposit"
                  ? "text-green-600"
                  : "text-rose-600"
                }`}
            >
              {data.transactiontype === "credit" || data.transactiontype === "deposit" ? '+' : '-'}
              {data?.amount.toFixed(2)}{" "}
              {
                data.typeText === 'Swap'
                  ? 'USDT'
                  : type === 7
                    ? 'USDT'
                    : data.depositType === 'usdt'
                      ? 'USDT'
                      : 'MTHT'
              }
            </span>
            {/* <IoEye /> */}
          </span>
        </div>
      </div>
      {type === 6 && showDetails && (
        <div className=" text-[11px] -mt-4 text-slate-950 px-4 py-2 bg-[#bdcadf] rounded-b-md space-y-1">
          <div>
            <strong>Name</strong>: {data?.customerName}
          </div>
          <div>
            <strong>Email</strong>: {data?.customerEmail}
          </div>
          <div>
            <strong>Transaction type</strong>: {data?.transactiontype}
          </div>
        </div>
      )}
    </>
  );
};

const tabData = [
  {
    label: `Transaction`,
    // content: <div>Today Transactions</div>,
    typeValue: -1,
  },
  {
    label: "Staking",
    // content: <div>Today Transactions</div>,
    // content: <div>Daily Reward History</div>,
    typeValue: 0,
  },
  {
    label: "Affiliate",
    // content: <div>Today Transactions</div>,
    // content: <div>Affiliate Transaction</div>,
    typeValue: 1,
  },
  {
    label: "Deposit",
    // content: <div>Today Transactions</div>,
    // content: <div>Deposit History</div>,
    typeValue: 2,
  },
  {
    label: "Withdrawal",
    content: <div>Withdraw History</div>,
    typeValue: 4
  },
  // {
  //   label: "Direct Refferal",
  //   content: <div>Direct Referral</div>,
  //   typeValue: 4
  // },
  {
    label: "Fund Transfer",
    // content: <div>Today Transactions</div>,
    // content: <div>Transfer List</div>,
    typeValue: 6,
  },
  {
    label: "Swap",
    content: <div>Swap</div>,
    typeValue: 7
  },
];

export const MyTransactionList = () => {
  const defaultLimit = 10;
  const [params, setParams] = useState({
    type: -1,
    search: "",
    page: 1,
    limit: defaultLimit,
  });
  const debouncedQuery = useDebounce(params, 500);
  const handlePageChange = (limit: number) =>
    setParams((current) => ({ ...current, limit }));

  const handleSearch = (search: string) =>
    setParams((current) => ({ ...current, search }));
  const {
    data,
    isLoading,
    refetch: refetchList,
  } = useFetchAllTransaction(params);

  const handleTypeChange = (tabIndex: number) =>
    setParams((current) => {
      const typeValue = tabData[tabIndex]?.typeValue;
      return {
        ...current,
        type: typeValue,
      };
    });
  useEffect(() => {
    refetchList();
  }, [debouncedQuery]);

  return (
    <div>
      <SearchInput
        label="Search"
        name="search"
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search"
      />
      <Tabs tabs={tabData} handdetabChange={handleTypeChange} />
      <div className="space-y-4">
        <div className="w-full flex flex-col gap-2 text-gray-300">
          <div className="w-full flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-4">
              <span className="text-xs truncate">Token</span>
              <span className="text-xs truncate">ID</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs truncate">Amount</span>
            </div>
          </div>

          {isLoading ? (
            <Loader />
          ) : data?.data?.length && data?.data?.length < 1 ? (
            <BlankRow />
          ) : data?.data ? (
            data.data.map((row, key) => (
              <ListCard type={params.type} index={key} data={row} key={key} />
            ))
          ) : null}

          {data?.totalCount && data.totalCount > params.limit ? (
            <div className="flex items-center justify-center mt-6">
              <Button
                text=""
                className="loadmore relative"
                onClick={() => handlePageChange(params.limit + defaultLimit)}
              >
                <span className="circle" aria-hidden="true">
                  <span className="icon arrow"></span>
                </span>
                <span className="button-text">Load More</span>
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
