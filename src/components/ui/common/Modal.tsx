import React from 'react';
import Button from './input/Button';
import okayIcon from "../../../../public/images/ok.png";
import ErrorIcon from "../../../../public/images/error-icon-4.png";
import Link from 'next/link';

import Image from 'next/image';
import { IoClose } from 'react-icons/io5';
interface ModalProps {
  isOpen: boolean;
  title?: string;
  children?: React.ReactNode;
}

interface ToasMessageModalProps {
  isOpen: boolean;
  onClose?: () => void;
  type: 'success' | 'error',
  message?: string
};

interface BlogPostModalProps {
  isOpen: boolean;
  message: string;
  onClose?: () => void;
};

interface LogoutModal {
  isOpen: boolean;
  onClose?: () => void;
  handleLogout: () => void;
};

interface SupportTicket {
  isOpen: boolean;
  children: React.ReactElement
};

const Modal: React.FC<ModalProps> = ({ isOpen, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed text-center inset-0  bg-opacity-50 flex items-center justify-center z-[9999] overflow-y-auto">
      <div className='relative overflow-y-auto max-h-[90vh] lg:w-1/3 md:w-2/3 w-[90%] h-auto  p-4 bg-[#283884] rounded-md shadow-md flex flex-col items-center'>
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
};

export const ToasMessageModal = (props: ToasMessageModalProps) => {
  const { isOpen, onClose, type } = props;
  return (
    <Modal isOpen={isOpen}>
      <div className='w-full flex flex-col items-center gap-6'>
        <Image className='' src={type == 'success' ? okayIcon : ErrorIcon} width={50} height={50} alt='iconI' />
        <h1 className='text-white text-start'>A confirmation link has been sent to your email. Please check your inbox to continue the registration process.</h1>
        <div className='w-full flex items-center justify-end gap-2'>
          <Link href={'/login'} className='tetx-md text-[#6c757d]'>
            <Button text='Back to login' />
          </Link>
          <Button text='Cancel' className='bg-[#dc3545]' disableStyle active={true} onClick={onClose} />
        </div>
      </div>
    </Modal>
  )
};

export const BlogPostModal = (props: BlogPostModalProps) => {
  const { isOpen, message, onClose } = props;
  return (
    <Modal isOpen={isOpen}>
      <div className='w-full flex flex-col items-center gap-6'>
        <p>
          {message}
        </p>
        <Button text='Close' onClick={onClose} />
      </div>
    </Modal>
  )
};

export const LogoutModal = (props: LogoutModal) => {
  const { isOpen, onClose, handleLogout } = props;
  return (
    <Modal isOpen={isOpen}>
      <div className='w-full flex flex-col  gap-1'>
        <div className='mb-5 flex items-center justify-between'>

          <h1 className='text-white text-start w-full text-xl'>Confirm Logout </h1>
          <IoClose onClick={onClose} className='text-slate-200 text-4xl cursor-pointer' />
        </div>
        <div>

          <h2 className='text-white text-start w-full mb-6'>Are you sure to logout ?</h2>
          <div className='flex gap-2 justify-end w-full'>
            <Button text='' onClick={onClose} disableStyle className='bg-[#6c757d] rounded-md text-[15px]  p-0' >Cancel</Button>
            <Button text='' onClick={handleLogout} btnStyle="btn-error" disableStyle className='bg-[#dc3545] rounded-md text-[15px] p-0'>Logout</Button>
          </div>
        </div>
      </div>
    </Modal>
  )
};

export const SuprtTicketModal = (props: SupportTicket) => {
  const { isOpen, children } = props;
  return (
    <Modal isOpen={isOpen}>
      {children}
    </Modal>
  )
};

export default Modal;
