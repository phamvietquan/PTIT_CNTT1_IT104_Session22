import { Alert } from "antd";

export default function B5ss22() {
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 400 }}>
        <Alert message="Thêm tài khoản thành công" closable type="success"></Alert>
        <Alert message="Thêm mới tài khoản thất bại" closable type="warning"></Alert>
        <Alert message="Tên không được để trống" closable type="error"></Alert>
      </div>
    </>
  );
}
