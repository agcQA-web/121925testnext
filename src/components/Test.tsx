import React from "react";

interface TestProps {
  children?: React.ReactNode;
  className?: string;
}

const Test: React.FC<TestProps> = ({ children, className = "" }) => {
  return (
    <div className={className}>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        Header 1
      </h1>

      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        Header 1
      </h1>
      <h1
        className={
          "text-4xl font-extrabold tracking-tight h-[40px] text-destructive"
        }
      >
        Header 1
      </h1>
    </div>
  );
};

export default Test;
