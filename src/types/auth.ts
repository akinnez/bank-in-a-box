

//payloads type for authentication operations


export interface LoginData extends LoginCred {
  deviceToken?: string;
  deviceId: string;
  deviceModel: string;
  deviceName: string;
}

export type LoginCred = {
  email?: string;
  phone?:string
  password: string;
};
export type LoginPasscode = {
  email: string;
  passcode: string;
};

export type Session = {
  token: string | null;
  isAuthenticated: boolean;
};

export type CreatePasscode = {
  password: string;
  passcode: string;
};
export type CreateUser = {
  firstName: string;
  lastName: string;
  code: string;
  password: string;
  transactionPin:string
  // userType: userType;
  referralCode?: string; //optional
};

//Response type for authentication actions
export interface PasscodeUpdate {
  oldPasscode: string;
  newPasscode: string;
}
export interface LoginResponse {
    accessToken: string;
    meta: LoginMetaRes
  }

  export interface LoginMetaRes{
      userType: userType;
      isStaticAccountCreated: boolean;
      staticAccountSetupStatus:any,
      isSetupPasscode: boolean;
      isPasscodeSet: boolean;
      isEmailVerified?: boolean;
       isPhoneVerified?: boolean;
      isTransactionPinSet: boolean;
      role: {
        name: string;
        permissions: [];
      };
    };

    export interface IIdentityVerify{
      identityType: "NIN"|"BVN",
      nin?:string,
      bvn?:string
    }
     export interface verifyRes extends Omit<IIdentityVerify,'identityType'>{
        verificationId?:string
     }