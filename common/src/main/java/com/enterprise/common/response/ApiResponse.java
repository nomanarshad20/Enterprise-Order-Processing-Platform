package com.enterprise.common.response;
import java.time.LocalDateTime;
public record ApiResponse<T>(boolean success,String message,T data,String correlationId,LocalDateTime timestamp){ public static <T> ApiResponse<T> ok(String message,T data,String correlationId){return new ApiResponse<>(true,message,data,correlationId,LocalDateTime.now());}}
