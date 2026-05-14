import React from "react";
import LottieView from "lottie-react-native";

const LootiAnimation = ({ path, width, height }: {
    path: string;
    width: number;
    height: number;
}) => {
    return (
        <LottieView
            source={path}
            style={{ width, height }}
            autoPlay
            loop
        />
    )
}

export default LootiAnimation