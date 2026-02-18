"use client"
import { useEffect, useState } from 'react';
import { UserInfo } from './UserInfo';
import { useFetchAuthprofile, useFetchCustomerList } from "@/services/authService";
import { DownlineApiParams } from "@/types/auth/"
import { useDebounce } from '@/hooks/useDebounce';
import Loader from '../ui/common/Loader';
import TeamdetailCard from '../cards/TeamdetailCard';
import Button from '../ui/common/input/Button';
import { dateTimeFormat } from '@/utils';
import { useFetchCustomerWallet } from '@/services/customerService';

export default function Profile() {
  const [params, setParams] = useState<DownlineApiParams>({
    name: '',
    email: '',
    level: '',
    page: 1,
    limit: 10
  });
  const debouncedQuery = useDebounce(params, 500);
  const { data: userData, isLoading, refetch } = useFetchAuthprofile();
  const { data: teamList, isLoading: isLoadingTeamList, refetch: refetchTeamList } = useFetchCustomerList(debouncedQuery)
      const { data:userWallet, refetch:refetchWallet } = useFetchCustomerWallet();
  
  // const handdePageChange = (page: number) => setParams(current => ({ ...current, page }))
  // console.log('teamList', teamList)
  const handdleSearch = (name: string) => setParams(current => ({ ...current, name }))
  const handdeLabelChnage = (level: string) => setParams(current => ({ ...current, level }))
  const handdeLoadMore = (limit: number) => setParams(current => ({ ...current, limit }))
  useEffect(() => {
    refetch();
    refetchWallet()
  }, [])
  useEffect(() => { 
    refetchTeamList();
  }, [debouncedQuery])

  // console.log('userWallet', userWallet)
  return (
    <>

      <div >
        {isLoading ? <Loader /> : <UserInfo data={userData?.data} userWallet={
    userWallet ?? {
      mainbalance: 0,
      mainbalanceamount: 0,
      todayStakingReward: 0,
      lastmonthstaking: 0,
      stakingwallet: 0,
      todayAffiliateReward: 0,
      lastmonthaffiliate: 0,
      affiliatewallet: 0,
      communityusers: 0,
      totalholding: 0,
      alltimestaking:0,
      alltimeaffiliate:0,
    }
  } totalDownline={teamList && teamList?.totalCount}
        />} 
        {/* Team Section */}
        <div className="container mx-auto mt-6 px-5" >
          <div className="row mb-4">
            <div className="col-12 mb-3">
              <h3 className="text-xl font-semibold text-slate-200">My Team</h3>
              <small className="text-gray-300">The Talent Powering Our Success</small>
            </div>
          </div>

          {/* Filter Inputs */}
          <div className="row mb-4 flex  sm:items-center gap-4">
            <div className="col-8 basis-2/3 ">
              <input
                type="text"
                name="name"
                className="form-control text-white w-full border border-blue-600 rounded px-3 py-2.5 text-sm"
                placeholder="Search by name, email, phone number etc"
                onChange={e => handdleSearch(e?.target?.value)}
              />
            </div>
            <div className="col-4 basis-1/3">
              <select
                name="level"
                className="form-control text-white bg-[#08155e] w-full border border-blue-600 rounded px-3 py-2.5 text-sm"
                onChange={e => handdeLabelChnage(e?.target?.value)}
              >
                <option value="" disabled>Select Level (1-10)</option>
                <option value="">All</option>
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          </div>
          <div className=''>
            <div className=''>

              {isLoadingTeamList ? (<Loader />) : teamList?.data?.map((dt, key) => (                
                <TeamdetailCard key={key} count={key + 1}
                  customerId={dt.customerId}
                  name={`${dt?.firstName} ${dt?.lastName}`}
                  level={dt?.level}
                  email={dt?.emailAddress}
                  phone={dt?.phoneNumber}
                  sponsor={dt?.sponsor?.firstName}
                  rank={dt?.rank}
                  joinDate={new Date(dt?.joinDate).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })} />
              ))}
            </div>
          </div>
          {teamList?.totalCount && teamList?.totalCount > params?.limit ? (
            <div className='text-center'>

              <Button className='text-sm loadmore relative' disableStyle text='' onClick={() => handdeLoadMore(params?.limit + 10)} >
                <span className="circle" aria-hidden="true">
                  <span className="icon arrow"></span>
                </span>
                <span className="button-text">Load More</span>
              </Button>

            </div>
          ) : null}
        </div>
      </div>
    </>
  )
}
