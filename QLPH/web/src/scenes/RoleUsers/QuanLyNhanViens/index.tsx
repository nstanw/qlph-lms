import { Button, Card, Col, Dropdown, Row, Spin, Table, message } from "antd";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../../../helpers/use-store";
import { IFilterDto } from "../../../models/IFilterDto";
import { PagedResultTotalDto } from "../../../services/dto/pagedResultTotalDto";
import { ViewNhanVien } from "../../../services/nhanViens/dto/ViewNhanVien";
import nhanVienService from "../../../services/nhanViens/nhanVienService";
import UserColumn from "./column";
import DialogBaoDiLam from "./components/DialogBaoDiLam";
import DialogBaoNghi from "./components/DialogBaoNghi";
import DialogCreateUser from "./components/dialogCreateUser";
import UserSearchs from "./search";

const Users = observer(() => {
    const { sessionStore } = useStore();
    const navigate = useNavigate();
    const location = useLocation();

    // Parse URL parameters to restore state
    const urlParams = new URLSearchParams(location.search);
    const [users, setUsers] = useState<PagedResultTotalDto<ViewNhanVien>>();
    const [pageSize, setPageSize] = useState<number>(parseInt(urlParams.get("pageSize") || "20"));
    const [skipCount, setSkipCount] = useState<number>(parseInt(urlParams.get("skipCount") || "0"));
    const [spinning, setSpinning] = useState<boolean>(false);
    const [q, setQ] = useState<string>(urlParams.get("q") || "");
    const [selectedUserForBaoNghi, setSelectedUserForBaoNghi] = useState<string | null>(null);
    const [selectedUserForBaoDiLam, setSelectedUserForBaoDiLam] = useState<string | null>(null);
    const [visibleBaoNghi, setVisibleBaoNghi] = useState<boolean>(false);
    const [visibleBaoDiLam, setVisibleBaoDiLam] = useState<boolean>(false);
    const [filterDtos, setFilterDtos] = useState<IFilterDto[]>(() => {
        const savedFilters = urlParams.get("filters");
        if (savedFilters) {
            try {
                return JSON.parse(decodeURIComponent(savedFilters));
            } catch {
                return [{ property: "isNhanVienCongTy", value: "true", operator: "eq" }];
            }
        }
        return [{ property: "isNhanVienCongTy", value: "true", operator: "eq" }];
    });

    // Function to update URL parameters
    const updateUrlParams = useCallback(
        (newQ?: string, newFilters?: IFilterDto[], newPageSize?: number, newSkipCount?: number) => {
            const params = new URLSearchParams();
            if (newQ !== undefined && newQ.trim()) {
                params.set("q", newQ.trim());
            }
            if (newFilters && newFilters.length > 0) {
                params.set("filters", encodeURIComponent(JSON.stringify(newFilters)));
            }
            if (newPageSize !== undefined) {
                params.set("pageSize", newPageSize.toString());
            }
            if (newSkipCount !== undefined) {
                params.set("skipCount", newSkipCount.toString());
            }

            const newUrl = `${location.pathname}${params.toString() ? "?" + params.toString() : ""}`;
            window.history.replaceState({}, "", newUrl);
        },
        [location.pathname],
    );

    const getAllUsers = useCallback(async () => {
        setSpinning(true);
        try {
            const result = await nhanVienService.getAllViewNhanVien({
                limit: pageSize,
                start: skipCount,
                q,
                filter: JSON.stringify(filterDtos),
            });
            setUsers(result);
        } catch (error) {
            console.error("Failed to get users: ", error);
            message.error("Có lỗi xảy ra khi tải danh sách người dùng");
        } finally {
            setSpinning(false);
        }
    }, [pageSize, skipCount, q, filterDtos]);

    const handleTableChange = useCallback(
        (pagination: any) => {
            const newPageSize = pagination.pageSize;
            const newSkipCount = (pagination.current - 1) * pagination.pageSize;
            setPageSize(newPageSize);
            setSkipCount(newSkipCount);
            updateUrlParams(q, filterDtos, newPageSize, newSkipCount);
        },
        [q, filterDtos, updateUrlParams],
    );

    useEffect(() => {
        getAllUsers();
    }, [getAllUsers]);

    useEffect(() => {
        sessionStore.setTitle("Quản lý người dùng");
    }, [sessionStore]);

    return (
        <>
            <Card>
                <Spin spinning={spinning}>
                    <UserSearchs
                        handleSubmit={async (newQ, newFilter) => {
                            const finalQ = newQ !== undefined ? newQ : q;
                            const finalFilter = newFilter !== undefined ? newFilter : filterDtos;

                            if (newQ !== undefined) {
                                setQ(newQ);
                            }
                            if (newFilter !== undefined) {
                                setFilterDtos(newFilter);
                            }
                            setSkipCount(0); // Reset to first page when searching
                            updateUrlParams(finalQ, finalFilter, pageSize, 0);
                        }}
                    />
                    <Row>
                        <DialogCreateUser
                            onCancel={() => {}}
                            onOk={async () => {
                                getAllUsers();
                            }}
                        />
                        <Col span={24}>
                            <Table
                                style={{ marginTop: 8 }}
                                rowKey={(record) => record?.id || record?.userID || Math.random().toString()}
                                bordered={true}
                                columns={[
                                    ...UserColumn,
                                    {
                                        title: "Action",
                                        key: "Action",
                                        width: 50,
                                        render: (text: string, record: ViewNhanVien) => {
                                            if (!record || !record.maNhanVien) {
                                                return null;
                                            }

                                            return (
                                                <div>
                                                    <Dropdown
                                                        trigger={["click"]}
                                                        menu={{
                                                            items: [
                                                                {
                                                                    key: "edit",
                                                                    label: "Edit",
                                                                    onClick: () => {
                                                                        // Preserve current state in URL when navigating to detail
                                                                        const currentParams = new URLSearchParams();
                                                                        if (q && q.trim()) {
                                                                            currentParams.set("q", q.trim());
                                                                        }
                                                                        if (filterDtos && filterDtos.length > 0) {
                                                                            currentParams.set(
                                                                                "filters",
                                                                                encodeURIComponent(JSON.stringify(filterDtos)),
                                                                            );
                                                                        }
                                                                        currentParams.set("pageSize", pageSize.toString());
                                                                        currentParams.set("skipCount", skipCount.toString());

                                                                        navigate(`/RoleUsers/User/${record.userID}?${currentParams.toString()}`);
                                                                    },
                                                                },
                                                                record.isNhanVienCongTy
                                                                    ? {
                                                                          key: "bao-nghi",
                                                                          label: "Báo nghỉ",
                                                                          onClick: () => {
                                                                              setSelectedUserForBaoNghi(record.maNhanVien);
                                                                              setVisibleBaoNghi(true);
                                                                          },
                                                                      }
                                                                    : {
                                                                          key: "bao-di-lam",
                                                                          label: "Báo đi làm",
                                                                          onClick: () => {
                                                                              setSelectedUserForBaoDiLam(record.maNhanVien);
                                                                              setVisibleBaoDiLam(true);
                                                                          },
                                                                      },
                                                            ],
                                                        }}
                                                        placement="bottomLeft"
                                                    >
                                                        <Button type="primary">Actions</Button>
                                                    </Dropdown>
                                                </div>
                                            );
                                        },
                                    },
                                ]}
                                dataSource={users === undefined ? [] : (users.items || []).filter(Boolean)}
                                loading={spinning}
                                pagination={{
                                    pageSize: pageSize,
                                    total: users === undefined ? 0 : users.count,
                                    current: Math.floor(skipCount / pageSize) + 1,
                                    showSizeChanger: true,
                                    showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} bản ghi`,
                                }}
                                onChange={handleTableChange}
                            />
                        </Col>
                    </Row>
                </Spin>
            </Card>
            <DialogBaoNghi
                visible={visibleBaoNghi}
                maNhanVien={selectedUserForBaoNghi || ""}
                onCancel={() => {
                    setVisibleBaoNghi(false);
                    setSelectedUserForBaoNghi(null);
                }}
                onOk={async () => {
                    await getAllUsers();
                    setVisibleBaoNghi(false);
                    setSelectedUserForBaoNghi(null);
                }}
            />
            <DialogBaoDiLam
                visible={visibleBaoDiLam}
                maNhanVien={selectedUserForBaoDiLam || ""}
                onCancel={() => {
                    setVisibleBaoDiLam(false);
                    setSelectedUserForBaoDiLam(null);
                }}
                onOk={async () => {
                    await getAllUsers();
                    setVisibleBaoDiLam(false);
                    setSelectedUserForBaoDiLam(null);
                }}
            />
        </>
    );
});

export default Users;
