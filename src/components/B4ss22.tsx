import { Select } from "antd";

export default function B4ss22() {
  return (
    <>
      <Select
        placeholder="Nguyễn Văn Nam"
        options={[{ value: "Cài Đặt" }, { value: "Đổi mật khẩu" }, { value: "Đăng xuất" }]}
      ></Select>
    </>
  );
}
