import { Button, Flex } from "antd";

export default function B1ss22() {
  return (
    <>
      <Flex gap="small">
        <Button color="blue" variant="solid">
          Lưu
        </Button>
        <Button color="default" variant="filled">
          Huỷ
        </Button>
        <Button color="green" variant="solid">
          Thành công
        </Button>
        <Button color="orange" variant="solid">
          Cảnh báo
        </Button>
        <Button color="red" variant="solid">
          báo lỗi
        </Button>
        <Button color="cyan" variant="solid">
          Thông tin
        </Button>
        <Button color="blue" variant="link">
          Đường dẫn
        </Button>
      </Flex>
    </>
  );
}
