import { combineReducers, configureStore } from "@reduxjs/toolkit";
import chatInfoReducer from "./ChatInfo/chatInfo";
// import userEmailReducer from "./userInfo/userEmail";
// import userInfoReducer from "./userInfo/userInfoSlice";
import auth from "./users/actPostUsers/authSlice";
// import otp from "./register/otp/authSlice";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REGISTER,
  REHYDRATE,
  PERSIST,
  PURGE,
  PAUSE,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

// تكوين واحد للـ persist (يمكنك فصلهم إذا أردت)
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"], // أسماء الـ reducers التي تريد حفظها
  // أو يمكنك استخدام blacklist لاستبعاد ما لا تريد حفظه
};

const authPersistConfig = {
  key: "auth",
  storage: storage,
  whitelist: ["user", "accessToken"],
};


const rootReducer = combineReducers({
  chatInfo: chatInfoReducer,
  // otp: otp,
  // userInfo: userInfoReducer,
  auth: persistReducer(authPersistConfig, auth),
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REGISTER, REHYDRATE, PERSIST, PURGE, PAUSE],
      },
    }),
});

export const persistor = persistStore(store);

// اختياري: لتنظيف التخزين عند الحاجة
// persistor.purge();
