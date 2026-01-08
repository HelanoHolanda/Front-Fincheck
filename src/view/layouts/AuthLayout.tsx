import { Outlet } from "react-router-dom";
import ilustration from "../../assets/images/ilustration.png";
import Logo from "../../assets/images/Logo.svg";

export function AuthLayout() {
  return (
    <div className="flex w-full h-full">
      <div className=" w-full h-full flex justify-center items-center flex-col gap-16 md:w-1/2">
        <img src={Logo} className="h-6 text-gray-500 " />

        <div className="w-full max-w-[504px] bg-red-300 px-8">
          <Outlet />
        </div>
      </div>

      <div className="w-1/2 h-full p-8  justify-center items-center relative hidden md:flex">
        <img
          src={ilustration}
          className=" object-cover w-full h-full max-w-[656px] max-h-[960px] select-none rounded-[32px]"
        />

        <div className="max-w-[656px] bottom-8 bg-white p-10 rounded-b-[32px] absolute ">
          <img
            src={Logo}
            className="h-8 [filter:invert(35%)_sepia(72%)_saturate(547%)_hue-rotate(101deg)_brightness(94%)_contrast(86%)]"
          />
          <p className="text-gray-700 font-medium text-xl mt-6">
            Gerencie suas finanças pessoais de uma forma simples com o fincheck,
            e o melhor, totalmente de graça!
          </p>
        </div>
      </div>
    </div>

    // <Outlet />
  );
}
