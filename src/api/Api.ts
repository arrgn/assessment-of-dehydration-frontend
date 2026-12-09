/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export type SignStatus = "Опубликован" | "Черновик" | "Удален";

export interface SignListItem {
  id: number;
  title: string;
  description: string | null;
  dehydratingCoefficient: number | null;
  maxDehydratingCoefficient: number;
  vidSrc: string;
  imgSrc: string;
  status: SignStatus;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  isMine: 0 | 1;
  likesCount: number;
}

export interface SignList {
  signs: SignListItem[];
}

export interface SignFeedItem {
  id: number;
  title: string;
  description: string | null;
  dehydratingCoefficient: number | null;
  maxDehydratingCoefficient: number;
  vidSrc: string;
  imgSrc: string;
  status: SignStatus;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  isLiked: 0 | 1;
}

export interface SignResponse {
  id: number;
  title: string;
  description: string | null;
  dehydratingCoefficient: number | null;
  maxDehydratingCoefficient: number;
  vidSrc: string;
  imgSrc: string;
  status: SignStatus;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface PublishSignDto {
  /**
   * Название
   * @maxLength 255
   * @example "Сухие губы"
   */
  title: string;
  /**
   * Описание
   * @example "Признак обезвоживания"
   */
  description: string;
  /**
   * Коэффициент обезвоживания
   * @min 0
   * @max 32767
   * @example 5
   */
  dehydratingCoefficient: number;
  /**
   * Максимальный коэффициент
   * @min 0
   * @max 32767
   * @example 10
   */
  maxDehydratingCoefficient: number;
}

export interface LikeSignDto {
  /**
   * 1 — поставить лайк, 0 — снять
   * @example 1
   */
  like: 0 | 1;
}

export interface LikeResult {
  isLiked: 0 | 1;
  likesCount: number;
}

export interface RegisterUserDto {
  /**
   * Имя
   * @maxLength 255
   * @example "Иван"
   */
  name: string;
  /**
   * Логин (латиница, цифры, _ . -)
   * @minLength 3
   * @maxLength 64
   * @pattern ^[A-Za-z0-9_.-]+$
   * @example "ivan"
   */
  login: string;
  /**
   * Пароль, от 6 символов
   * @minLength 6
   * @maxLength 128
   * @example "secret123"
   */
  password: string;
}

export interface LoginUserDto {
  /**
   * Логин
   * @example "ivan"
   */
  login: string;
  /**
   * Пароль
   * @example "secret123"
   */
  password: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export type ContentType =
  | "application/json"
  | "application/vnd.api+json"
  | "multipart/form-data"
  | "application/x-www-form-urlencoded"
  | "text/plain";

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === "multipart/form-data" &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === "text/plain" &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Dehydration API
 * @version 1.0
 * @contact
 *
 * Оценка обезвоживания. Чтение доступно всем; методы создателя требуют авторизации: выполните POST /api/users/login — кука sessionId установится автоматически.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * @description Опубликованные услуги с фильтрами search/min/max. Доступно гостям; для авторизованных isMine отмечает свои услуги.
     *
     * @tags Услуги
     * @name SignsControllerGetSigns
     * @summary Список услуг
     * @request GET:/api/dehydration/signs
     */
    signsControllerGetSigns: (
      query?: {
        /**
         * Поиск по названию
         * @example "губы"
         */
        search?: string;
        /**
         * Минимальный коэффициент
         * @min 0
         * @example 0
         */
        min?: number;
        /**
         * Максимальный коэффициент
         * @min 0
         * @example 10
         */
        max?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SignList, any>({
        path: `/api/dehydration/signs`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Услуги
     * @name SignsControllerGetFirstFeedCard
     * @summary Первая карточка ленты услуг
     * @request GET:/api/dehydration/feed
     */
    signsControllerGetFirstFeedCard: (
      query?: {
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<SignFeedItem, void>({
        path: `/api/dehydration/feed`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Первая карточка с id не меньше указанного; с `?next=true` — следующая после него.
     *
     * @tags Услуги
     * @name SignsControllerGetFeedCard
     * @summary Карточка ленты по id
     * @request GET:/api/dehydration/feed/{id}
     */
    signsControllerGetFeedCard: (
      id: number,
      query?: {
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<SignFeedItem, void>({
        path: `/api/dehydration/feed/${id}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Черновик текущего пользователя (создателя).
     *
     * @tags Услуги
     * @name SignsControllerGetDraft
     * @summary Получить черновик
     * @request GET:/api/dehydration/add
     * @secure
     */
    signsControllerGetDraft: (params: RequestParams = {}) =>
      this.request<SignResponse, void>({
        path: `/api/dehydration/add`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Создаёт черновик с картинкой и видео. Создатель подставляется автоматически из сессии.
     *
     * @tags Услуги
     * @name SignsControllerCreateDraft
     * @summary Создать черновик услуги
     * @request POST:/api/dehydration/add
     * @secure
     */
    signsControllerCreateDraft: (
      data: {
        /** @example "Сухие губы" */
        title: string;
        /** @format binary */
        image: File;
        /** @format binary */
        video: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<SignResponse, void>({
        path: `/api/dehydration/add`,
        method: "POST",
        body: data,
        secure: true,
        type: "multipart/form-data",
        format: "json",
        ...params,
      }),

    /**
     * @description Заполняет поля черновика текущего пользователя и публикует его.
     *
     * @tags Услуги
     * @name SignsControllerPublish
     * @summary Опубликовать услугу
     * @request PUT:/api/dehydration/add
     * @secure
     */
    signsControllerPublish: (
      data: PublishSignDto,
      params: RequestParams = {},
    ) =>
      this.request<SignResponse, void>({
        path: `/api/dehydration/add`,
        method: "PUT",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * @description Помечает свою услугу удалённой (только создатель).
     *
     * @tags Услуги
     * @name SignsControllerRemove
     * @summary Удалить услугу
     * @request DELETE:/api/dehydration/delete/{id}
     * @secure
     */
    signsControllerRemove: (id: number, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/api/dehydration/delete/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description like=1 — поставить, like=0 — снять.
     *
     * @tags Услуги
     * @name SignsControllerSetLike
     * @summary Поставить/снять лайк
     * @request POST:/api/dehydration/like/{id}
     * @secure
     */
    signsControllerSetLike: (
      id: number,
      data: LikeSignDto,
      params: RequestParams = {},
    ) =>
      this.request<LikeResult, void>({
        path: `/api/dehydration/like/${id}`,
        method: "POST",
        body: data,
        secure: true,
        type: "application/json",
        format: "json",
        ...params,
      }),
  };
}
