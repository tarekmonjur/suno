import {
  AwaitedReactNode,
  JSXElementConstructor,
  ReactElement,
  ReactNode,
  ReactPortal,
} from 'react';

interface IWrapperProps {
  children:
    | string
    | number
    | bigint
    | boolean
    | ReactElement<any, string | JSXElementConstructor<any>>
    | Iterable<ReactNode>
    | ReactPortal
    | Promise<AwaitedReactNode>
    | null
    | undefined;
  className?: string;
}

export function HomeWrapper({ children, className }: IWrapperProps) {
  return (
    <div className="w-full flex justify-center gap-2 bg-[#F5F5F5]">
      <div
        className={`xs:ml-3 xs:mr-3 h-full xs:w-[380px] sm:w-[480px] md:w-[768px] lg:w-[80%] xl:w-[80%] 2xl:w-[1440px] flex flex-col pb-20 mt-[90px] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
