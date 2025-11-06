import React from "react";

const Shimmer = () => {
  return (
    <div>
      <div class="spinner"></div>
    </div>
  );
};

const ShimmerCard=()=>{
    return <div>

        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
        <Shimmer/>
    </div>
}

export default ShimmerCard;