import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from "@tanstack/react-query";
import type { ActivityItem, Allocation, Complaint, CreateAllocationBody, CreateComplaintBody, CreateFeeBody, CreateRoomBody, CreateStudentBody, CreateVisitorBody, DashboardStats, DuesSummary, Fee, HealthStatus, ListAllocationsParams, ListComplaintsParams, ListFeesParams, ListRoomsParams, ListStudentsParams, ListVisitorsParams, Room, Student, UpdateComplaintBody, Visitor } from "./api.schemas";
import { customFetch } from "../custom-fetch";
import type { ErrorType, BodyType } from "../custom-fetch";
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
/**
 * @summary Health check
 */
export declare const getHealthCheckUrl: () => string;
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all students
 */
export declare const getListStudentsUrl: (params?: ListStudentsParams) => string;
export declare const listStudents: (params?: ListStudentsParams, options?: RequestInit) => Promise<Student[]>;
export declare const getListStudentsQueryKey: (params?: ListStudentsParams) => readonly ["/api/students", ...ListStudentsParams[]];
export declare const getListStudentsQueryOptions: <TData = Awaited<ReturnType<typeof listStudents>>, TError = ErrorType<unknown>>(params?: ListStudentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStudents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listStudents>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListStudentsQueryResult = NonNullable<Awaited<ReturnType<typeof listStudents>>>;
export type ListStudentsQueryError = ErrorType<unknown>;
/**
 * @summary List all students
 */
export declare function useListStudents<TData = Awaited<ReturnType<typeof listStudents>>, TError = ErrorType<unknown>>(params?: ListStudentsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStudents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Register a new student
 */
export declare const getCreateStudentUrl: () => string;
export declare const createStudent: (createStudentBody: CreateStudentBody, options?: RequestInit) => Promise<Student>;
export declare const getCreateStudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createStudent>>, TError, {
        data: BodyType<CreateStudentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createStudent>>, TError, {
    data: BodyType<CreateStudentBody>;
}, TContext>;
export type CreateStudentMutationResult = NonNullable<Awaited<ReturnType<typeof createStudent>>>;
export type CreateStudentMutationBody = BodyType<CreateStudentBody>;
export type CreateStudentMutationError = ErrorType<unknown>;
/**
 * @summary Register a new student
 */
export declare const useCreateStudent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createStudent>>, TError, {
        data: BodyType<CreateStudentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createStudent>>, TError, {
    data: BodyType<CreateStudentBody>;
}, TContext>;
/**
 * @summary Get student by ID
 */
export declare const getGetStudentUrl: (id: number) => string;
export declare const getStudent: (id: number, options?: RequestInit) => Promise<Student>;
export declare const getGetStudentQueryKey: (id: number) => readonly [`/api/students/${number}`];
export declare const getGetStudentQueryOptions: <TData = Awaited<ReturnType<typeof getStudent>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStudent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getStudent>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetStudentQueryResult = NonNullable<Awaited<ReturnType<typeof getStudent>>>;
export type GetStudentQueryError = ErrorType<unknown>;
/**
 * @summary Get student by ID
 */
export declare function useGetStudent<TData = Awaited<ReturnType<typeof getStudent>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStudent>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update student
 */
export declare const getUpdateStudentUrl: (id: number) => string;
export declare const updateStudent: (id: number, createStudentBody: CreateStudentBody, options?: RequestInit) => Promise<Student>;
export declare const getUpdateStudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateStudent>>, TError, {
        id: number;
        data: BodyType<CreateStudentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateStudent>>, TError, {
    id: number;
    data: BodyType<CreateStudentBody>;
}, TContext>;
export type UpdateStudentMutationResult = NonNullable<Awaited<ReturnType<typeof updateStudent>>>;
export type UpdateStudentMutationBody = BodyType<CreateStudentBody>;
export type UpdateStudentMutationError = ErrorType<unknown>;
/**
 * @summary Update student
 */
export declare const useUpdateStudent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateStudent>>, TError, {
        id: number;
        data: BodyType<CreateStudentBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateStudent>>, TError, {
    id: number;
    data: BodyType<CreateStudentBody>;
}, TContext>;
/**
 * @summary Delete student
 */
export declare const getDeleteStudentUrl: (id: number) => string;
export declare const deleteStudent: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteStudentMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteStudent>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteStudent>>, TError, {
    id: number;
}, TContext>;
export type DeleteStudentMutationResult = NonNullable<Awaited<ReturnType<typeof deleteStudent>>>;
export type DeleteStudentMutationError = ErrorType<unknown>;
/**
 * @summary Delete student
 */
export declare const useDeleteStudent: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteStudent>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteStudent>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List all rooms
 */
export declare const getListRoomsUrl: (params?: ListRoomsParams) => string;
export declare const listRooms: (params?: ListRoomsParams, options?: RequestInit) => Promise<Room[]>;
export declare const getListRoomsQueryKey: (params?: ListRoomsParams) => readonly ["/api/rooms", ...ListRoomsParams[]];
export declare const getListRoomsQueryOptions: <TData = Awaited<ReturnType<typeof listRooms>>, TError = ErrorType<unknown>>(params?: ListRoomsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listRooms>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listRooms>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListRoomsQueryResult = NonNullable<Awaited<ReturnType<typeof listRooms>>>;
export type ListRoomsQueryError = ErrorType<unknown>;
/**
 * @summary List all rooms
 */
export declare function useListRooms<TData = Awaited<ReturnType<typeof listRooms>>, TError = ErrorType<unknown>>(params?: ListRoomsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listRooms>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a room
 */
export declare const getCreateRoomUrl: () => string;
export declare const createRoom: (createRoomBody: CreateRoomBody, options?: RequestInit) => Promise<Room>;
export declare const getCreateRoomMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createRoom>>, TError, {
        data: BodyType<CreateRoomBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createRoom>>, TError, {
    data: BodyType<CreateRoomBody>;
}, TContext>;
export type CreateRoomMutationResult = NonNullable<Awaited<ReturnType<typeof createRoom>>>;
export type CreateRoomMutationBody = BodyType<CreateRoomBody>;
export type CreateRoomMutationError = ErrorType<unknown>;
/**
 * @summary Create a room
 */
export declare const useCreateRoom: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createRoom>>, TError, {
        data: BodyType<CreateRoomBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createRoom>>, TError, {
    data: BodyType<CreateRoomBody>;
}, TContext>;
/**
 * @summary Get room by ID
 */
export declare const getGetRoomUrl: (id: number) => string;
export declare const getRoom: (id: number, options?: RequestInit) => Promise<Room>;
export declare const getGetRoomQueryKey: (id: number) => readonly [`/api/rooms/${number}`];
export declare const getGetRoomQueryOptions: <TData = Awaited<ReturnType<typeof getRoom>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRoom>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRoom>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRoomQueryResult = NonNullable<Awaited<ReturnType<typeof getRoom>>>;
export type GetRoomQueryError = ErrorType<unknown>;
/**
 * @summary Get room by ID
 */
export declare function useGetRoom<TData = Awaited<ReturnType<typeof getRoom>>, TError = ErrorType<unknown>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRoom>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Update room
 */
export declare const getUpdateRoomUrl: (id: number) => string;
export declare const updateRoom: (id: number, createRoomBody: CreateRoomBody, options?: RequestInit) => Promise<Room>;
export declare const getUpdateRoomMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateRoom>>, TError, {
        id: number;
        data: BodyType<CreateRoomBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateRoom>>, TError, {
    id: number;
    data: BodyType<CreateRoomBody>;
}, TContext>;
export type UpdateRoomMutationResult = NonNullable<Awaited<ReturnType<typeof updateRoom>>>;
export type UpdateRoomMutationBody = BodyType<CreateRoomBody>;
export type UpdateRoomMutationError = ErrorType<unknown>;
/**
 * @summary Update room
 */
export declare const useUpdateRoom: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateRoom>>, TError, {
        id: number;
        data: BodyType<CreateRoomBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateRoom>>, TError, {
    id: number;
    data: BodyType<CreateRoomBody>;
}, TContext>;
/**
 * @summary Delete room
 */
export declare const getDeleteRoomUrl: (id: number) => string;
export declare const deleteRoom: (id: number, options?: RequestInit) => Promise<void>;
export declare const getDeleteRoomMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteRoom>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof deleteRoom>>, TError, {
    id: number;
}, TContext>;
export type DeleteRoomMutationResult = NonNullable<Awaited<ReturnType<typeof deleteRoom>>>;
export type DeleteRoomMutationError = ErrorType<unknown>;
/**
 * @summary Delete room
 */
export declare const useDeleteRoom: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof deleteRoom>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof deleteRoom>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List all room allocations
 */
export declare const getListAllocationsUrl: (params?: ListAllocationsParams) => string;
export declare const listAllocations: (params?: ListAllocationsParams, options?: RequestInit) => Promise<Allocation[]>;
export declare const getListAllocationsQueryKey: (params?: ListAllocationsParams) => readonly ["/api/allocations", ...ListAllocationsParams[]];
export declare const getListAllocationsQueryOptions: <TData = Awaited<ReturnType<typeof listAllocations>>, TError = ErrorType<unknown>>(params?: ListAllocationsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAllocations>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listAllocations>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListAllocationsQueryResult = NonNullable<Awaited<ReturnType<typeof listAllocations>>>;
export type ListAllocationsQueryError = ErrorType<unknown>;
/**
 * @summary List all room allocations
 */
export declare function useListAllocations<TData = Awaited<ReturnType<typeof listAllocations>>, TError = ErrorType<unknown>>(params?: ListAllocationsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listAllocations>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Allocate a room to a student
 */
export declare const getCreateAllocationUrl: () => string;
export declare const createAllocation: (createAllocationBody: CreateAllocationBody, options?: RequestInit) => Promise<Allocation>;
export declare const getCreateAllocationMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createAllocation>>, TError, {
        data: BodyType<CreateAllocationBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createAllocation>>, TError, {
    data: BodyType<CreateAllocationBody>;
}, TContext>;
export type CreateAllocationMutationResult = NonNullable<Awaited<ReturnType<typeof createAllocation>>>;
export type CreateAllocationMutationBody = BodyType<CreateAllocationBody>;
export type CreateAllocationMutationError = ErrorType<unknown>;
/**
 * @summary Allocate a room to a student
 */
export declare const useCreateAllocation: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createAllocation>>, TError, {
        data: BodyType<CreateAllocationBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createAllocation>>, TError, {
    data: BodyType<CreateAllocationBody>;
}, TContext>;
/**
 * @summary End a room allocation (checkout)
 */
export declare const getEndAllocationUrl: (id: number) => string;
export declare const endAllocation: (id: number, options?: RequestInit) => Promise<Allocation>;
export declare const getEndAllocationMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof endAllocation>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof endAllocation>>, TError, {
    id: number;
}, TContext>;
export type EndAllocationMutationResult = NonNullable<Awaited<ReturnType<typeof endAllocation>>>;
export type EndAllocationMutationError = ErrorType<unknown>;
/**
 * @summary End a room allocation (checkout)
 */
export declare const useEndAllocation: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof endAllocation>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof endAllocation>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary List fee records
 */
export declare const getListFeesUrl: (params?: ListFeesParams) => string;
export declare const listFees: (params?: ListFeesParams, options?: RequestInit) => Promise<Fee[]>;
export declare const getListFeesQueryKey: (params?: ListFeesParams) => readonly ["/api/fees", ...ListFeesParams[]];
export declare const getListFeesQueryOptions: <TData = Awaited<ReturnType<typeof listFees>>, TError = ErrorType<unknown>>(params?: ListFeesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listFees>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listFees>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListFeesQueryResult = NonNullable<Awaited<ReturnType<typeof listFees>>>;
export type ListFeesQueryError = ErrorType<unknown>;
/**
 * @summary List fee records
 */
export declare function useListFees<TData = Awaited<ReturnType<typeof listFees>>, TError = ErrorType<unknown>>(params?: ListFeesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listFees>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Create a fee record
 */
export declare const getCreateFeeUrl: () => string;
export declare const createFee: (createFeeBody: CreateFeeBody, options?: RequestInit) => Promise<Fee>;
export declare const getCreateFeeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createFee>>, TError, {
        data: BodyType<CreateFeeBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createFee>>, TError, {
    data: BodyType<CreateFeeBody>;
}, TContext>;
export type CreateFeeMutationResult = NonNullable<Awaited<ReturnType<typeof createFee>>>;
export type CreateFeeMutationBody = BodyType<CreateFeeBody>;
export type CreateFeeMutationError = ErrorType<unknown>;
/**
 * @summary Create a fee record
 */
export declare const useCreateFee: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createFee>>, TError, {
        data: BodyType<CreateFeeBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createFee>>, TError, {
    data: BodyType<CreateFeeBody>;
}, TContext>;
/**
 * @summary Mark fee as paid
 */
export declare const getPayFeeUrl: (id: number) => string;
export declare const payFee: (id: number, options?: RequestInit) => Promise<Fee>;
export declare const getPayFeeMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof payFee>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof payFee>>, TError, {
    id: number;
}, TContext>;
export type PayFeeMutationResult = NonNullable<Awaited<ReturnType<typeof payFee>>>;
export type PayFeeMutationError = ErrorType<unknown>;
/**
 * @summary Mark fee as paid
 */
export declare const usePayFee: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof payFee>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof payFee>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Get dues summary per student
 */
export declare const getGetDuesSummaryUrl: () => string;
export declare const getDuesSummary: (options?: RequestInit) => Promise<DuesSummary[]>;
export declare const getGetDuesSummaryQueryKey: () => readonly ["/api/fees/dues-summary"];
export declare const getGetDuesSummaryQueryOptions: <TData = Awaited<ReturnType<typeof getDuesSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDuesSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDuesSummary>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDuesSummaryQueryResult = NonNullable<Awaited<ReturnType<typeof getDuesSummary>>>;
export type GetDuesSummaryQueryError = ErrorType<unknown>;
/**
 * @summary Get dues summary per student
 */
export declare function useGetDuesSummary<TData = Awaited<ReturnType<typeof getDuesSummary>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDuesSummary>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary List all complaints
 */
export declare const getListComplaintsUrl: (params?: ListComplaintsParams) => string;
export declare const listComplaints: (params?: ListComplaintsParams, options?: RequestInit) => Promise<Complaint[]>;
export declare const getListComplaintsQueryKey: (params?: ListComplaintsParams) => readonly ["/api/complaints", ...ListComplaintsParams[]];
export declare const getListComplaintsQueryOptions: <TData = Awaited<ReturnType<typeof listComplaints>>, TError = ErrorType<unknown>>(params?: ListComplaintsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listComplaints>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listComplaints>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListComplaintsQueryResult = NonNullable<Awaited<ReturnType<typeof listComplaints>>>;
export type ListComplaintsQueryError = ErrorType<unknown>;
/**
 * @summary List all complaints
 */
export declare function useListComplaints<TData = Awaited<ReturnType<typeof listComplaints>>, TError = ErrorType<unknown>>(params?: ListComplaintsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listComplaints>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Register a complaint
 */
export declare const getCreateComplaintUrl: () => string;
export declare const createComplaint: (createComplaintBody: CreateComplaintBody, options?: RequestInit) => Promise<Complaint>;
export declare const getCreateComplaintMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createComplaint>>, TError, {
        data: BodyType<CreateComplaintBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createComplaint>>, TError, {
    data: BodyType<CreateComplaintBody>;
}, TContext>;
export type CreateComplaintMutationResult = NonNullable<Awaited<ReturnType<typeof createComplaint>>>;
export type CreateComplaintMutationBody = BodyType<CreateComplaintBody>;
export type CreateComplaintMutationError = ErrorType<unknown>;
/**
 * @summary Register a complaint
 */
export declare const useCreateComplaint: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createComplaint>>, TError, {
        data: BodyType<CreateComplaintBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createComplaint>>, TError, {
    data: BodyType<CreateComplaintBody>;
}, TContext>;
/**
 * @summary Update complaint status
 */
export declare const getUpdateComplaintUrl: (id: number) => string;
export declare const updateComplaint: (id: number, updateComplaintBody: UpdateComplaintBody, options?: RequestInit) => Promise<Complaint>;
export declare const getUpdateComplaintMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateComplaint>>, TError, {
        id: number;
        data: BodyType<UpdateComplaintBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof updateComplaint>>, TError, {
    id: number;
    data: BodyType<UpdateComplaintBody>;
}, TContext>;
export type UpdateComplaintMutationResult = NonNullable<Awaited<ReturnType<typeof updateComplaint>>>;
export type UpdateComplaintMutationBody = BodyType<UpdateComplaintBody>;
export type UpdateComplaintMutationError = ErrorType<unknown>;
/**
 * @summary Update complaint status
 */
export declare const useUpdateComplaint: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof updateComplaint>>, TError, {
        id: number;
        data: BodyType<UpdateComplaintBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof updateComplaint>>, TError, {
    id: number;
    data: BodyType<UpdateComplaintBody>;
}, TContext>;
/**
 * @summary List visitor records
 */
export declare const getListVisitorsUrl: (params?: ListVisitorsParams) => string;
export declare const listVisitors: (params?: ListVisitorsParams, options?: RequestInit) => Promise<Visitor[]>;
export declare const getListVisitorsQueryKey: (params?: ListVisitorsParams) => readonly ["/api/visitors", ...ListVisitorsParams[]];
export declare const getListVisitorsQueryOptions: <TData = Awaited<ReturnType<typeof listVisitors>>, TError = ErrorType<unknown>>(params?: ListVisitorsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listVisitors>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listVisitors>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListVisitorsQueryResult = NonNullable<Awaited<ReturnType<typeof listVisitors>>>;
export type ListVisitorsQueryError = ErrorType<unknown>;
/**
 * @summary List visitor records
 */
export declare function useListVisitors<TData = Awaited<ReturnType<typeof listVisitors>>, TError = ErrorType<unknown>>(params?: ListVisitorsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listVisitors>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Log a visitor entry
 */
export declare const getCreateVisitorUrl: () => string;
export declare const createVisitor: (createVisitorBody: CreateVisitorBody, options?: RequestInit) => Promise<Visitor>;
export declare const getCreateVisitorMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createVisitor>>, TError, {
        data: BodyType<CreateVisitorBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof createVisitor>>, TError, {
    data: BodyType<CreateVisitorBody>;
}, TContext>;
export type CreateVisitorMutationResult = NonNullable<Awaited<ReturnType<typeof createVisitor>>>;
export type CreateVisitorMutationBody = BodyType<CreateVisitorBody>;
export type CreateVisitorMutationError = ErrorType<unknown>;
/**
 * @summary Log a visitor entry
 */
export declare const useCreateVisitor: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof createVisitor>>, TError, {
        data: BodyType<CreateVisitorBody>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof createVisitor>>, TError, {
    data: BodyType<CreateVisitorBody>;
}, TContext>;
/**
 * @summary Check out a visitor
 */
export declare const getCheckoutVisitorUrl: (id: number) => string;
export declare const checkoutVisitor: (id: number, options?: RequestInit) => Promise<Visitor>;
export declare const getCheckoutVisitorMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof checkoutVisitor>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof checkoutVisitor>>, TError, {
    id: number;
}, TContext>;
export type CheckoutVisitorMutationResult = NonNullable<Awaited<ReturnType<typeof checkoutVisitor>>>;
export type CheckoutVisitorMutationError = ErrorType<unknown>;
/**
 * @summary Check out a visitor
 */
export declare const useCheckoutVisitor: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof checkoutVisitor>>, TError, {
        id: number;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof checkoutVisitor>>, TError, {
    id: number;
}, TContext>;
/**
 * @summary Get dashboard overview stats
 */
export declare const getGetDashboardStatsUrl: () => string;
export declare const getDashboardStats: (options?: RequestInit) => Promise<DashboardStats>;
export declare const getGetDashboardStatsQueryKey: () => readonly ["/api/dashboard/stats"];
export declare const getGetDashboardStatsQueryOptions: <TData = Awaited<ReturnType<typeof getDashboardStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDashboardStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getDashboardStats>>>;
export type GetDashboardStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get dashboard overview stats
 */
export declare function useGetDashboardStats<TData = Awaited<ReturnType<typeof getDashboardStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDashboardStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
/**
 * @summary Get recent system activity
 */
export declare const getGetRecentActivityUrl: () => string;
export declare const getRecentActivity: (options?: RequestInit) => Promise<ActivityItem[]>;
export declare const getGetRecentActivityQueryKey: () => readonly ["/api/dashboard/recent-activity"];
export declare const getGetRecentActivityQueryOptions: <TData = Awaited<ReturnType<typeof getRecentActivity>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentActivity>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getRecentActivity>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetRecentActivityQueryResult = NonNullable<Awaited<ReturnType<typeof getRecentActivity>>>;
export type GetRecentActivityQueryError = ErrorType<unknown>;
/**
 * @summary Get recent system activity
 */
export declare function useGetRecentActivity<TData = Awaited<ReturnType<typeof getRecentActivity>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getRecentActivity>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map