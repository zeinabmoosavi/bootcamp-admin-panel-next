import { useMutation, useQueryClient,useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useContext, useState } from "react";
import { toast } from "react-hot-toast";
import { loginUser, registerUser } from "../config/api";
import { AuthContext } from "../providers/AuthProvider";
import { getProduct,createProduct, updateProduct } from "../config/api"; 

const useRegister = () => {
  const [responsMessage, setResponseMessage] = useState("");
  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      setResponseMessage("ثبت نام با موفقیت انجام شد.");
    },
    onError: (error) => {
      if (error.response?.status === 400) {
        setResponseMessage("کاربر وجود دارد.");
      } else {
        setResponseMessage("ارتباط با سرور امکان پذیر نیست.");
      }
    },
  });
  return {
    register: mutation.mutate,
    isPending: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    message: responsMessage,
    data: mutation.data,
  };
};

export { useRegister };

const useLogin = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const { login } = useContext(AuthContext);
  const router = useRouter();

  const mutation = useMutation({
    
    mutationFn: loginUser,
    onSuccess: (res, variables) => {
      const { username } = variables;
      login(res.token, username);
      toast.success("با موفقیت وارد شدید");
      router.push("/dashboard");
    },
    onError: () => {
      setErrorMessage("نام کاربری و رمز عبور اشتباه است.");
    },
  });
  const clearMessage = () => setErrorMessage("");
  return {
    login: mutation.mutate,
    isPending: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    message: errorMessage,
    data: mutation.data,
    clearMessage,
  };
};

export { useLogin };


const useProducts = (pageNumber, searchQuery) => {
  return useQuery({
    queryKey: ["products", pageNumber, 4,searchQuery || "" ],
    queryFn: getProduct,
  });
};



 const useProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) =>
      id ? updateProduct(id, data) : createProduct(data),

    onSuccess: (data, variables) => {
      const { id } = variables;
      toast.success(id ? "محصول با موفقیت ویرایش شد" : "محصول با موفقیت اضافه شد");
      queryClient.refetchQueries({ queryKey: ["products"],  type: "active", });
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "خطایی در عملیات رخ داد");
    },
  });
};


export { useProducts, useProductMutation}